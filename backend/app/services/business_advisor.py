from __future__ import annotations

from app.schemas import AdvisorRequest, AdvisorResponse


def _expense_ratio(revenue: float, expenses: float) -> float:
    return expenses / revenue if revenue > 0 else 1


def generate_business_advice(request: AdvisorRequest) -> AdvisorResponse:
    """Generate explainable rule-based business advice from simulation results.

    This intentionally avoids external AI dependencies for the portfolio MVP.
    The output shape is stable so a future Ollama/Qwen3 layer can replace the
    text generation while keeping the same frontend contract.
    """

    summary = request.summary
    health = request.health
    first_month = request.months[0]
    last_month = request.months[-1]
    expense_ratio = _expense_ratio(first_month.revenue, first_month.total_expenses)
    risks: list[str] = []
    opportunities: list[str] = []
    actions: list[str] = []

    if summary.annual_profit <= 0:
        risks.append("The 12-month forecast is unprofitable, which increases cash pressure.")
        actions.append("Review pricing, product mix, and operating costs before adding new fixed expenses.")
    else:
        opportunities.append("The business is forecast to generate positive annual profit.")
        actions.append("Reinvest a controlled portion of profit into the highest-return growth channel.")

    if summary.runway_months is not None and summary.runway_months < 6:
        risks.append("Runway is below 6 months, leaving limited time to recover from weak sales.")
        actions.append("Delay hiring and increase cash reserves until runway is above 6 months.")

    if summary.cash_balance_after_12_months < request.inputs.initial_capital:
        risks.append("Ending cash is below starting capital, suggesting the business is consuming reserves.")
        actions.append("Set a monthly cash target and reduce discretionary spend until cash stabilizes.")
    else:
        opportunities.append("Cash balance improves over the forecast period.")

    if expense_ratio >= 0.85:
        risks.append("Expenses consume most of monthly revenue, leaving a thin operating margin.")
        actions.append("Reduce operating expenses by 10% within the next quarter or improve gross margin.")
    elif expense_ratio <= 0.65:
        opportunities.append("The current cost structure leaves room for marketing or capacity investment.")

    if last_month.revenue > first_month.revenue:
        opportunities.append("Revenue growth compounds through the 12-month forecast.")
    elif request.inputs.monthly_growth_rate <= 0:
        risks.append("Revenue is flat or declining, limiting future profit expansion.")
        actions.append("Test one acquisition channel and one pricing experiment over the next 30 days.")

    if health.risk_level == "HIGH":
        risks.append("Business health score indicates high operating risk.")
        actions.append("Prioritize cash preservation and break-even improvements before expansion.")
    elif health.risk_level == "LOW":
        opportunities.append("Business health score indicates a lower-risk operating position.")

    if not risks:
        risks.append("No critical risk was detected in the current forecast, but assumptions should be reviewed monthly.")

    if not opportunities:
        opportunities.append("Improve revenue quality and expense efficiency before scaling.")

    if not actions:
        actions.append("Track revenue, expenses, and cash balance monthly against this forecast.")

    executive_summary = (
        f"BizSim AI rates this business as {health.risk_level} risk with a health score of "
        f"{health.score}/100. The forecast ends with cash of {summary.cash_balance_after_12_months:,.0f} "
        f"and annual profit of {summary.annual_profit:,.0f}."
    )

    return AdvisorResponse(
        executive_summary=executive_summary,
        key_risks=list(dict.fromkeys(risks)),
        growth_opportunities=list(dict.fromkeys(opportunities)),
        recommended_actions=list(dict.fromkeys(actions)),
    )
