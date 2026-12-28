import test from "node:test";
import assert from "node:assert/strict";
import { compareRethQuote, validateInputs } from "./calc.mjs";

test("computes protocol value and net market proceeds", () => {
  const r = compareRethQuote({
    protocolRate: 1.1, marketRate: 1.08, rethAmount: 2,
    feeBps: 30, fixedFeeEth: 0.001,
  });
  assert.equal(r.protocolValueEth, 2.2);
  assert.equal(r.marketGrossEth, 2.16);
  assert.ok(Math.abs(r.totalFeeEth - 0.00748) < 1e-12);
  assert.ok(Math.abs(r.marketNetEth - 2.15252) < 1e-12);
  assert.ok(Math.abs(r.differenceEth - (-0.04748)) < 1e-12);
});

test("zero fees preserve the gross quote", () => {
  const r = compareRethQuote({ protocolRate: 1.1, marketRate: 1.1, rethAmount: 1 });
  assert.equal(r.marketNetEth, 1.1);
  assert.equal(r.differenceEth, 0);
});

test("reports a positive net difference when market quote is better", () => {
  const r = compareRethQuote({ protocolRate: 1.1, marketRate: 1.12, rethAmount: 3 });
  assert.ok(r.differenceEth > 0);
  assert.ok(r.differencePct > 0);
});

test("rejects zero and negative rates or amount", () => {
  assert.throws(() => validateInputs({ protocolRate: 0, marketRate: 1, rethAmount: 1 }), RangeError);
  assert.throws(() => validateInputs({ protocolRate: 1, marketRate: -1, rethAmount: 1 }), RangeError);
  assert.throws(() => validateInputs({ protocolRate: 1, marketRate: 1, rethAmount: 0 }), RangeError);
});

test("rejects invalid and excessive fees", () => {
  assert.throws(() => validateInputs({ protocolRate: 1, marketRate: 1, rethAmount: 1, feeBps: 10001 }), RangeError);
  assert.throws(() => validateInputs({ protocolRate: 1, marketRate: 1, rethAmount: 1, fixedFeeEth: -0.1 }), RangeError);
});

test("rejects NaN and infinite values", () => {
  assert.throws(() => validateInputs({ protocolRate: NaN, marketRate: 1, rethAmount: 1 }), TypeError);
  assert.throws(() => validateInputs({ protocolRate: 1, marketRate: Infinity, rethAmount: 1 }), TypeError);
});
