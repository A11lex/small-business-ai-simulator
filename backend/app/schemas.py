from __future__ import annotations

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


def to_camel(value: str) -> str:
    head, *tail = value.split("_")
    return head + "".join(word.capitalize() for word in tail)


class ApiModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class SimulationInput(ApiModel):
    business_name: str = Field(min_length=1, max_length=120)
    initial_capital: float = Field(ge=0, le=1_000_000_000_000)
    monthly_revenue: float = Field(ge=0, le=1_000_000_000_000)
    monthly_fixed_expenses: float = Field(ge=0, le=1_000_000_000_000)
    monthly_variable_expenses: float = Field(ge=0, le=1_000_000_000_000)
    monthly_growth_rate: float = Field(ge=-100, le=1000)


class MonthlyForecast(ApiModel):
    month: int
    revenue: float
    fixed_expenses: float
    variable_expenses: float
    total_expenses: float
    profit: float
    cash_balance: float


class SimulationSummary(ApiModel):
    monthly_profit: float
    annual_profit: float
    break_even_month: int | None
    cash_balance_after_12_months: float
    runway_months: float | None


class BusinessHealth(ApiModel):
    score: int
    risk_level: Literal["LOW", "MEDIUM", "HIGH"]
    profitability_score: int
    cash_flow_score: int
    growth_score: int
    resilience_score: int


class SimulationResult(ApiModel):
    months: list[MonthlyForecast]
    summary: SimulationSummary
    health: BusinessHealth


class ScenarioComparison(ApiModel):
    scenario: str
    label: str
    original: SimulationSummary
    new: SimulationSummary
    difference_percent: float


class SimulationResponse(SimulationResult):
    id: int
    created_at: datetime
    inputs: SimulationInput
    scenarios: list[ScenarioComparison]


class AdvisorRequest(ApiModel):
    inputs: SimulationInput
    months: list[MonthlyForecast]
    summary: SimulationSummary
    health: BusinessHealth


class AdvisorResponse(ApiModel):
    executive_summary: str
    key_risks: list[str]
    growth_opportunities: list[str]
    recommended_actions: list[str]


class Pagination(ApiModel):
    page: int
    page_size: int
    total_items: int
    total_pages: int


class SimulationListResponse(ApiModel):
    data: list[SimulationResponse]
    pagination: Pagination
