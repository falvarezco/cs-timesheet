import { describe, it, expect } from "vitest";
import { formatCurrency } from "./format";

describe("formatCurrency", () => {
  it("formats a whole number", () => {
    expect(formatCurrency(100)).toBe("$100.00");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });

  it("formats a decimal value", () => {
    expect(formatCurrency(75.5)).toBe("$75.50");
  });

  it("formats a large number with commas", () => {
    expect(formatCurrency(10000)).toBe("$10,000.00");
  });

  it("formats a negative number", () => {
    expect(formatCurrency(-50)).toBe("-$50.00");
  });
});
