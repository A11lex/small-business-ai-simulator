import assert from "node:assert/strict";
import test from "node:test";

import { demoPresets, getDemoPresetById } from "./demo-presets.ts";

test("provides the required small business demo presets", () => {
  assert.deepEqual(
    demoPresets.map((preset) => preset.id),
    ["tattoo-shop", "nail-salon", "coffee-shop", "online-store"],
  );
});

test("keeps demo preset inputs realistic and API-compatible", () => {
  for (const preset of demoPresets) {
    assert.ok(preset.input.businessName.length > 0);
    assert.ok(preset.input.initialCapital > 0);
    assert.ok(preset.input.monthlyRevenue > 0);
    assert.ok(preset.input.monthlyFixedExpenses > 0);
    assert.ok(preset.input.monthlyVariableExpenses > 0);
    assert.ok(preset.input.monthlyGrowthRate >= 0);
    assert.ok(preset.input.monthlyGrowthRate <= 15);
  }
});

test("retrieves a copied preset by id", () => {
  const preset = getDemoPresetById("coffee-shop");

  assert.equal(preset.input.businessName, "Morning Bean Coffee");
  assert.notEqual(preset.input, getDemoPresetById("coffee-shop").input);
});
