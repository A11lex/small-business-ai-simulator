import assert from "node:assert/strict";
import test from "node:test";

test("uses NEXT_PUBLIC_API_URL for the API base URL", async () => {
  process.env.NEXT_PUBLIC_API_URL = "https://small-business-ai-simulator.onrender.com/";

  const { API_BASE_URL } = await import(`./api.ts?env=${Date.now()}`);

  assert.equal(API_BASE_URL, "https://small-business-ai-simulator.onrender.com");
});

test("posts advisor requests to the backend advisor endpoint", async () => {
  process.env.NEXT_PUBLIC_API_URL = "https://small-business-ai-simulator.onrender.com";
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init });
    return new Response(
      JSON.stringify({
        executiveSummary: "Stable forecast",
        keyRisks: [],
        growthOpportunities: [],
        recommendedActions: [],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }) as typeof fetch;

  const { createAdvisorReport } = await import(`./api.ts?advisor=${Date.now()}`);
  await createAdvisorReport({
    id: 1,
    createdAt: "2026-06-23T00:00:00Z",
    inputs: {
      businessName: "Test",
      initialCapital: 100000,
      monthlyRevenue: 50000,
      monthlyFixedExpenses: 20000,
      monthlyVariableExpenses: 10000,
      monthlyGrowthRate: 5,
    },
    months: [],
    summary: {
      monthlyProfit: 20000,
      annualProfit: 240000,
      breakEvenMonth: 1,
      cashBalanceAfter12Months: 340000,
      runwayMonths: null,
    },
    health: {
      score: 80,
      riskLevel: "LOW",
      profitabilityScore: 30,
      cashFlowScore: 25,
      growthScore: 15,
      resilienceScore: 10,
    },
    scenarios: [],
  });

  assert.equal(calls[0].url, "https://small-business-ai-simulator.onrender.com/advisor");
  assert.equal(calls[0].init?.method, "POST");
});
