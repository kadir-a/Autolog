import test from "node:test";
import assert from "node:assert/strict";
import { monthKeys, totals, sample } from "./data.js";
test("Altı ay yıl değişiminde doğru sıralanır", () =>
  assert.deepEqual(monthKeys(new Date(2026, 1, 1)), [
    "2025-09",
    "2025-10",
    "2025-11",
    "2025-12",
    "2026-01",
    "2026-02",
  ]));
test("LPG ve benzin ayrı toplanır, kuruş korunur", () =>
  assert.deepEqual(
    totals([
      { type: "LPG", cost: 0.1 },
      { type: "Benzin", cost: 150 },
      { type: "LPG", cost: 0.2 },
    ]),
    [0.3, 150, 0, 0],
  ));
test("Boş defter toplamı sıfırdır", () =>
  assert.deepEqual(totals([]), [0, 0, 0, 0]));
test("Örnek giderler doğru hesaplanır", () =>
  assert.deepEqual(totals(sample().rows), [4884, 3520, 4250, 800]));
