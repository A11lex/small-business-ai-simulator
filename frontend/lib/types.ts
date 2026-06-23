export type RiskLevel = "LOW" | "MEDIUM" | "HIGH";

export interface SimulationInput {
  businessName: string;
  initialCapital: number;
  monthlyRevenue: number;
  monthlyFixedExpenses: number;
  monthlyVariableExpenses: number;
  monthlyGrowthRate: number;
}

export interface MonthlyForecast {
  month: number;
  revenue: number;
  fixedExpenses: number;
  variableExpenses: number;
  totalExpenses: number;
  profit: number;
  cashBalance: number;
}

export interface SimulationSummary {
  monthlyProfit: number;
  annualProfit: number;
  breakEvenMonth: number | null;
  cashBalanceAfter12Months: number;
  runwayMonths: number | null;
}

export interface BusinessHealth {
  score: number;
  riskLevel: RiskLevel;
  profitabilityScore: number;
  cashFlowScore: number;
  growthScore: number;
  resilienceScore: number;
}

export interface ScenarioComparison {
  scenario: string;
  label: string;
  original: SimulationSummary;
  new: SimulationSummary;
  differencePercent: number;
}

export interface SimulationResponse {
  id: number;
  createdAt: string;
  inputs: SimulationInput;
  months: MonthlyForecast[];
  summary: SimulationSummary;
  health: BusinessHealth;
  scenarios: ScenarioComparison[];
}

export interface AdvisorResponse {
  executiveSummary: string;
  keyRisks: string[];
  growthOpportunities: string[];
  recommendedActions: string[];
}
