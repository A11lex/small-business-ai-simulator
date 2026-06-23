import assert from "node:assert/strict";
import test from "node:test";

import { getMessages, isLocale } from "./i18n.ts";

test("supports English and Thai locale codes only", () => {
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("th"), true);
  assert.equal(isLocale("jp"), false);
});

test("provides localized labels for critical dashboard actions", () => {
  const english = getMessages("en");
  const thai = getMessages("th");

  assert.equal(english.form.runSimulation, "Run 12-month simulation");
  assert.equal(thai.form.runSimulation, "จำลองธุรกิจ 12 เดือน");
  assert.notEqual(english.dashboard.title, thai.dashboard.title);
  assert.notEqual(english.scenarios.title, thai.scenarios.title);
});

test("keeps the English and Thai dictionaries structurally identical", () => {
  const keys = (value: Record<string, unknown>, prefix = ""): string[] =>
    Object.entries(value).flatMap(([key, nested]) => {
      const path = prefix ? `${prefix}.${key}` : key;
      return typeof nested === "object" && nested !== null
        ? keys(nested as Record<string, unknown>, path)
        : [path];
    });

  assert.deepEqual(keys(getMessages("th")).sort(), keys(getMessages("en")).sort());
});

test("does not show localhost-specific API recovery guidance in production-facing errors", () => {
  assert.equal(getMessages("en").dashboard.serverHelp.includes("8000"), false);
  assert.equal(getMessages("th").dashboard.serverHelp.includes("8000"), false);
});
