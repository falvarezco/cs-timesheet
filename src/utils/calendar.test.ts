import { describe, it, expect } from "vitest";
import { getDaysInMonth, getDayOfWeek, getWeeksOfMonth } from "./calendar";

describe("getDaysInMonth", () => {
  it("returns 31 for January", () => {
    expect(getDaysInMonth(2026, 0)).toBe(31);
  });

  it("returns 28 for February in a non-leap year", () => {
    expect(getDaysInMonth(2025, 1)).toBe(28);
  });

  it("returns 29 for February in a leap year", () => {
    expect(getDaysInMonth(2024, 1)).toBe(29);
  });

  it("returns 30 for April", () => {
    expect(getDaysInMonth(2026, 3)).toBe(30);
  });
});

describe("getDayOfWeek", () => {
  it("returns 0 for Sunday", () => {
    // 2026-01-04 is a Sunday
    expect(getDayOfWeek(2026, 0, 4)).toBe(0);
  });

  it("returns 4 for Thursday", () => {
    // 2026-01-01 is a Thursday
    expect(getDayOfWeek(2026, 0, 1)).toBe(4);
  });
});

describe("getWeeksOfMonth", () => {
  it("returns an array of 7-element arrays", () => {
    const weeks = getWeeksOfMonth(2026, 0); // January 2026
    for (const week of weeks) {
      expect(week).toHaveLength(7);
    }
  });

  it("pads the first week with nulls before the first day", () => {
    // January 2026 starts on Thursday (index 4)
    const weeks = getWeeksOfMonth(2026, 0);
    expect(weeks[0]).toEqual([null, null, null, null, 1, 2, 3]);
  });

  it("pads the last week with nulls after the last day", () => {
    // January 2026 has 31 days, ends on Saturday (index 6)
    const weeks = getWeeksOfMonth(2026, 0);
    const lastWeek = weeks[weeks.length - 1];
    expect(lastWeek).toEqual([25, 26, 27, 28, 29, 30, 31]);
  });

  it("handles a month starting on Sunday", () => {
    // March 2026 starts on Sunday
    const weeks = getWeeksOfMonth(2026, 2);
    expect(weeks[0]![0]).toBe(1);
  });

  it("handles February in a leap year", () => {
    const weeks = getWeeksOfMonth(2024, 1);
    const allDays = weeks.flat().filter((d) => d !== null);
    expect(allDays).toHaveLength(29);
    expect(allDays[allDays.length - 1]).toBe(29);
  });
});
