from __future__ import annotations

from enum import StrEnum

import numpy as np
import pandas as pd

from .schemas import (
    BusinessHealth,
    MonthlyForecast,
    ScenarioComparison,
    SimulationInput,
    SimulationResult,
    SimulationSummary,
)


class ScenarioType(StrEnum):
    INCREASE_CUSTOMERS = "INCREASE_CUSTOMERS"
    INCREASE_PRICES = "INCREASE_PRICES"
    INCREASE_EXPENSES = "INCREASE_EXPENSES"
    HIRE_EMPLOYEE = "HIRE_EMPLOYEE"


SCENARIO_LABELS = {
    ScenarioType.INCREASE_CUSTOMERS: "Increase customers by 20%",
    ScenarioType.INCREASE_PRICES: "Increase prices by 10%",
    ScenarioType.INCREASE_EXPENSES: "Increase expenses by 5,000",
    ScenarioType.HIRE_EMPLOYEE: "Hire one employee (+25,000/month)",
}


def _money(value: float) -> float:
    return round(float(value), 2)


def _score(inputs: SimulationInput, frame: pd.DataFrame) -> BusinessHealth:
    average_revenue = float(frame["revenue"].mean())
    average_profit = float(frame["profit"].mean())
    margin = average_profit / average_revenue if average_revenue else -1
    profitability = round(float(np.clip(margin / 0.25, 0, 1)) * 35)

    ending_cash = float(frame.iloc[-1]["cash_balance"])
    cash_ratio = ending_cash / inputs.initial_capital if inputs.initial_capital else (1 if ending_cash >= 0 else 0)
    cash_flow = round(float(np.clip(cash_ratio, 0, 1)) * 30)
    growth = round(float(np.clip(inputs.monthly_growth_rate / 10, 0, 1)) * 20)

    monthly_burn = max(-average_profit, 0)
    if monthly_burn == 0:
        resilience = 15
    else:
        runway = inputs.initial_capital / monthly_burn
        resilience = round(float(np.clip(runway / 12, 0, 1)) * 15)

    total = int(np.clip(profitability + cash_flow + growth + resilience, 0, 100))
    risk = "LOW" if total >= 70 else "MEDIUM" if total >= 40 else "HIGH"
    return BusinessHealth(
        score=total,
        risk_level=risk,
        profitability_score=profitability,
        cash_flow_score=cash_flow,
        growth_score=growth,
        resilience_score=resilience,
    )


def calculate_simulation(inputs: SimulationInput) -> SimulationResult:
    months = np.arange(1, 13)
    growth_factors = np.power(1 + inputs.monthly_growth_rate / 100, months - 1)
    revenue = inputs.monthly_revenue * growth_factors
    variable = inputs.monthly_variable_expenses * growth_factors
    fixed = np.full(12, inputs.monthly_fixed_expenses)
    expenses = fixed + variable
    profit = revenue - expenses
    cash = inputs.initial_capital + np.cumsum(profit)

    frame = pd.DataFrame(
        {
            "month": months,
            "revenue": revenue,
            "fixed_expenses": fixed,
            "variable_expenses": variable,
            "total_expenses": expenses,
            "profit": profit,
            "cash_balance": cash,
        }
    )
    cumulative_profit = frame["profit"].cumsum()
    break_even_rows = frame.loc[cumulative_profit >= 0, "month"]
    break_even = int(break_even_rows.iloc[0]) if not break_even_rows.empty else None
    average_profit = float(frame["profit"].mean())
    runway = None if average_profit >= 0 else _money(inputs.initial_capital / abs(average_profit))

    forecast = [
        MonthlyForecast(**{key: _money(value) if key != "month" else int(value) for key, value in row.items()})
        for row in frame.to_dict(orient="records")
    ]
    summary = SimulationSummary(
        monthly_profit=_money(profit[0]),
        annual_profit=_money(profit.sum()),
        break_even_month=break_even,
        cash_balance_after_12_months=_money(cash[-1]),
        runway_months=runway,
    )
    return SimulationResult(months=forecast, summary=summary, health=_score(inputs, frame))


def _scenario_inputs(inputs: SimulationInput, scenario: ScenarioType) -> SimulationInput:
    updates: dict[str, float] = {}
    if scenario == ScenarioType.INCREASE_CUSTOMERS:
        updates["monthly_revenue"] = inputs.monthly_revenue * 1.2
        updates["monthly_variable_expenses"] = inputs.monthly_variable_expenses * 1.2
    elif scenario == ScenarioType.INCREASE_PRICES:
        updates["monthly_revenue"] = inputs.monthly_revenue * 1.1
    elif scenario == ScenarioType.INCREASE_EXPENSES:
        updates["monthly_fixed_expenses"] = inputs.monthly_fixed_expenses + 5_000
    elif scenario == ScenarioType.HIRE_EMPLOYEE:
        updates["monthly_fixed_expenses"] = inputs.monthly_fixed_expenses + 25_000
    return inputs.model_copy(update=updates)


def compare_scenario(inputs: SimulationInput, scenario: ScenarioType) -> ScenarioComparison:
    original = calculate_simulation(inputs).summary
    changed = calculate_simulation(_scenario_inputs(inputs, scenario)).summary
    baseline = original.annual_profit
    if baseline == 0:
        difference = 0 if changed.annual_profit == 0 else 100
    else:
        difference = (changed.annual_profit - baseline) / abs(baseline) * 100
    return ScenarioComparison(
        scenario=scenario,
        label=SCENARIO_LABELS[scenario],
        original=original,
        new=changed,
        difference_percent=round(difference, 2),
    )


def compare_all_scenarios(inputs: SimulationInput) -> list[ScenarioComparison]:
    return [compare_scenario(inputs, scenario) for scenario in ScenarioType]

