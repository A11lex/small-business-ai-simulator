import os

os.environ["DATABASE_URL"] = "sqlite:///./test.db"

import pytest
from fastapi.testclient import TestClient

from app.main import app, get_cors_origins


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client


def payload() -> dict[str, object]:
    return {
        "businessName": "Northstar Studio",
        "initialCapital": 100000,
        "monthlyRevenue": 50000,
        "monthlyFixedExpenses": 20000,
        "monthlyVariableExpenses": 10000,
        "monthlyGrowthRate": 5,
    }


def test_creates_and_returns_a_persisted_simulation(client: TestClient) -> None:
    response = client.post("/api/v1/simulations", json=payload())

    assert response.status_code == 201
    body = response.json()
    assert body["id"] > 0
    assert body["inputs"]["businessName"] == "Northstar Studio"
    assert len(body["months"]) == 12
    assert len(body["scenarios"]) == 4

    fetched = client.get(f"/api/v1/simulations/{body['id']}")
    assert fetched.status_code == 200
    assert fetched.json()["id"] == body["id"]


def test_rejects_negative_financial_inputs(client: TestClient) -> None:
    invalid = payload() | {"initialCapital": -1}

    response = client.post("/api/v1/simulations", json=invalid)

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"


def test_lists_recent_simulations(client: TestClient) -> None:
    client.post("/api/v1/simulations", json=payload())

    response = client.get("/api/v1/simulations")

    assert response.status_code == 200
    assert response.json()["pagination"]["totalItems"] >= 1
    assert response.json()["data"][0]["inputs"]["businessName"] == "Northstar Studio"


def test_missing_simulation_uses_the_standard_error_shape(client: TestClient) -> None:
    response = client.get("/api/v1/simulations/999999")

    assert response.status_code == 404
    assert response.json() == {
        "error": {"code": "NOT_FOUND", "message": "Simulation not found"}
    }


def test_advisor_returns_rule_based_business_guidance(client: TestClient) -> None:
    simulation = client.post(
        "/api/v1/simulations",
        json=payload()
        | {
            "monthlyRevenue": 20_000,
            "monthlyFixedExpenses": 30_000,
            "monthlyVariableExpenses": 10_000,
            "monthlyGrowthRate": 0,
        },
    ).json()

    response = client.post("/advisor", json=simulation)

    assert response.status_code == 200
    body = response.json()
    assert body["executiveSummary"]
    assert any("Runway is below 6 months" in risk for risk in body["keyRisks"])
    assert any("Delay hiring" in action for action in body["recommendedActions"])


def test_cors_origins_include_configured_frontend_origin(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv(
        "FRONTEND_ORIGIN",
        "https://bizsim-ai.vercel.app/, https://preview-bizsim-ai.vercel.app",
    )

    assert get_cors_origins() == [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://bizsim-ai.vercel.app",
        "https://preview-bizsim-ai.vercel.app",
    ]
