from __future__ import annotations

import os
from contextlib import asynccontextmanager
from math import ceil

from fastapi import Depends, FastAPI, HTTPException, Query, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .database import Base, SessionLocal, engine
from .models import SimulationRecord
from .schemas import AdvisorRequest, AdvisorResponse, Pagination, SimulationInput, SimulationListResponse, SimulationResponse
from .services.business_advisor import generate_business_advice
from .simulation import calculate_simulation, compare_all_scenarios

DEFAULT_CORS_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"]


def get_cors_origins() -> list[str]:
    configured = [
        origin.strip().rstrip("/")
        for origin in os.getenv("FRONTEND_ORIGIN", "").split(",")
        if origin.strip()
    ]
    return list(dict.fromkeys([*DEFAULT_CORS_ORIGINS, *configured]))


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="BizSim AI API", version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=get_cors_origins(),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.exception_handler(RequestValidationError)
async def validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(
        status_code=422,
        content={
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "The request contains invalid business inputs.",
                "details": exc.errors(),
            }
        },
    )


@app.exception_handler(HTTPException)
async def http_error(_: Request, exc: HTTPException) -> JSONResponse:
    code = "NOT_FOUND" if exc.status_code == 404 else "HTTP_ERROR"
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": {"code": code, "message": str(exc.detail)}},
    )


def to_response(record: SimulationRecord) -> SimulationResponse:
    return SimulationResponse(
        id=record.id,
        created_at=record.created_at,
        inputs=record.input_data,
        **record.result_data,
    )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/advisor", response_model=AdvisorResponse)
def create_advisor_response(request: AdvisorRequest) -> AdvisorResponse:
    return generate_business_advice(request)


@app.post("/api/v1/simulations", response_model=SimulationResponse, status_code=201)
def create_simulation(inputs: SimulationInput, db: Session = Depends(get_db)) -> SimulationResponse:
    result = calculate_simulation(inputs)
    result_data = result.model_dump(mode="json", by_alias=True)
    result_data["scenarios"] = [
        scenario.model_dump(mode="json", by_alias=True) for scenario in compare_all_scenarios(inputs)
    ]
    record = SimulationRecord(
        business_name=inputs.business_name,
        input_data=inputs.model_dump(mode="json", by_alias=True),
        result_data=result_data,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return to_response(record)


@app.get("/api/v1/simulations/{simulation_id}", response_model=SimulationResponse)
def get_simulation(simulation_id: int, db: Session = Depends(get_db)) -> SimulationResponse:
    record = db.get(SimulationRecord, simulation_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Simulation not found")
    return to_response(record)


@app.get(
    "/api/v1/simulations",
    response_model=SimulationListResponse,
)
def list_simulations(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, alias="pageSize", ge=1, le=100),
    db: Session = Depends(get_db),
) -> SimulationListResponse:
    total = db.scalar(select(func.count()).select_from(SimulationRecord)) or 0
    records = db.scalars(
        select(SimulationRecord)
        .order_by(SimulationRecord.created_at.desc(), SimulationRecord.id.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
    ).all()
    return SimulationListResponse(
        data=[to_response(record) for record in records],
        pagination=Pagination(
            page=page,
            page_size=page_size,
            total_items=total,
            total_pages=ceil(total / page_size) if total else 0,
        ),
    )
