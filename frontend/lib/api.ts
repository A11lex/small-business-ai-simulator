import type { AdvisorResponse, SimulationInput, SimulationResponse } from "./types";

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

export async function createSimulation(input: SimulationInput): Promise<SimulationResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/simulations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error?.message ?? "The simulation service is unavailable.");
  }
  return response.json() as Promise<SimulationResponse>;
}

export async function createAdvisorReport(simulation: SimulationResponse): Promise<AdvisorResponse> {
  const response = await fetch(`${API_BASE_URL}/advisor`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(simulation),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error?.message ?? "The advisor service is unavailable.");
  }
  return response.json() as Promise<AdvisorResponse>;
}
