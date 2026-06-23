import type { SimulationInput, SimulationResponse } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function createSimulation(input: SimulationInput): Promise<SimulationResponse> {
  const response = await fetch(`${API_URL}/api/v1/simulations`, {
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

