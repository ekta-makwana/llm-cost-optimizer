import { describe, it, expect } from "vitest";
import { monthlyCost } from "./cost";

describe("monthlyCost", () => {
  it("computes input and output cost from per-million-token prices", () => {
    // 1000 requests x 1000 input tokens = 1M input tokens -> $3
    // 1000 requests x 500 output tokens = 0.5M output tokens -> $7.50
    const cost = monthlyCost({
      requestsPerMonth: 1000,
      inputTokens: 1000,
      outputTokens: 500,
      inputPricePerM: 3,
      outputPricePerM: 15,
    });
    expect(cost).toBeCloseTo(10.5);
  });

  it("returns 0 when there are no requests", () => {
    const cost = monthlyCost({
      requestsPerMonth: 0,
      inputTokens: 1000,
      outputTokens: 500,
      inputPricePerM: 3,
      outputPricePerM: 15,
    });
    expect(cost).toBe(0);
  });
});