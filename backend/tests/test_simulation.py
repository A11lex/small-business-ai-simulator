from app.schemas import SimulationInput
from app.simulation import ScenarioType, calculate_simulation, compare_scenario


def baseline() -> SimulationInput:
    return SimulationInput(
        business_name="Northstar Studio",
        initial_capital=100_000,
        monthly_revenue=50_000,
        monthly_fixed_expenses=20_000,
        monthly_variable_expenses=10_000,
        monthly_growth_rate=10,
    )


def test_compounds_revenue_and_variable_expenses_for_twelve_months() -> None:
    result = calculate_simulation(baseline())

    assert len(result.months) == 12
    assert result.months[0].revenue == 50_000
    assert result.months[1].revenue == 55_000
    assert result.months[1].variable_expenses == 11_000


def test_calculates_cash_and_break_even_from_cumulative_profit() -> None:
    result = calculate_simulation(baseline())

    assert result.summary.monthly_profit == 20_000
    assert result.summary.break_even_month == 1
    assert result.months[0].cash_balance == 120_000
    assert result.summary.cash_balance_after_12_months > 100_000


def test_reports_finite_runway_for_a_loss_making_business() -> None:
    inputs = baseline().model_copy(
        update={"monthly_revenue": 10_000, "monthly_growth_rate": 0}
    )

    result = calculate_simulation(inputs)

    assert result.summary.runway_months == 5
    assert result.summary.break_even_month is None
    assert result.health.risk_level == "HIGH"


def test_customer_scenario_returns_original_new_and_difference() -> None:
    comparison = compare_scenario(baseline(), ScenarioType.INCREASE_CUSTOMERS)

    assert comparison.scenario == ScenarioType.INCREASE_CUSTOMERS
    assert comparison.new.annual_profit > comparison.original.annual_profit
    assert comparison.difference_percent > 0


def test_health_score_remains_between_zero_and_one_hundred() -> None:
    result = calculate_simulation(baseline())

    assert 0 <= result.health.score <= 100

