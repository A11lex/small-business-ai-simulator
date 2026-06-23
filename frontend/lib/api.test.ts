import assert from "node:assert/strict";
import test from "node:test";

test("uses NEXT_PUBLIC_API_URL for the API base URL", async () => {
  process.env.NEXT_PUBLIC_API_URL = "https://small-business-ai-simulator.onrender.com/";

  const { API_BASE_URL } = await import(`./api.ts?env=${Date.now()}`);

  assert.equal(API_BASE_URL, "https://small-business-ai-simulator.onrender.com");
});
