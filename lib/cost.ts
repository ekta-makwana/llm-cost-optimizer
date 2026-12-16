/**
 * Monthly cost of one workload line, from published per-token prices.
 * Prices are in USD per 1 million tokens.
 */
export function monthlyCost(params: {
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  inputPricePerM: number;
  outputPricePerM: number;
}): number {
  const { requestsPerMonth, inputTokens, outputTokens, inputPricePerM, outputPricePerM } = params;
  const inputCost = (requestsPerMonth * inputTokens * inputPricePerM) / 1_000_000;
  const outputCost = (requestsPerMonth * outputTokens * outputPricePerM) / 1_000_000;
  return inputCost + outputCost;
}