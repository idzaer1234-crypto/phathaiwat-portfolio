export function validateInputs({ protocolRate, marketRate, rethAmount, feeBps = 0, fixedFeeEth = 0 }) {
  const values = { protocolRate, marketRate, rethAmount, feeBps, fixedFeeEth };
  for (const [name, value] of Object.entries(values)) {
    if (!Number.isFinite(Number(value))) throw new TypeError(`${name} must be a finite number`);
  }
  if (protocolRate <= 0 || marketRate <= 0 || rethAmount <= 0) {
    throw new RangeError("Rates and rETH amount must be greater than zero");
  }
  if (feeBps < 0 || feeBps > 10000 || fixedFeeEth < 0) {
    throw new RangeError("Fees must be non-negative; feeBps cannot exceed 10000");
  }
}

export function compareRethQuote({ protocolRate, marketRate, rethAmount, feeBps = 0, fixedFeeEth = 0 }) {
  validateInputs({ protocolRate, marketRate, rethAmount, feeBps, fixedFeeEth });
  const protocolValueEth = protocolRate * rethAmount;
  const marketGrossEth = marketRate * rethAmount;
  const proportionalFeeEth = marketGrossEth * (feeBps / 10000);
  const totalFeeEth = proportionalFeeEth + fixedFeeEth;
  const marketNetEth = marketGrossEth - totalFeeEth;
  const differenceEth = marketNetEth - protocolValueEth;
  const differencePct = (differenceEth / protocolValueEth) * 100;
  const rawSpreadPct = ((marketRate / protocolRate) - 1) * 100;
  return {
    protocolValueEth,
    marketGrossEth,
    proportionalFeeEth,
    fixedFeeEth,
    totalFeeEth,
    marketNetEth,
    differenceEth,
    differencePct,
    rawSpreadPct,
  };
}
