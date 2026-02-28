import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useTimesheetState } from "./useTimesheetState";

describe("useTimesheetState", () => {
  it("initializes with current month and year", () => {
    const { result } = renderHook(() => useTimesheetState());
    const now = new Date();
    expect(result.current.month).toBe(now.getMonth());
    expect(result.current.year).toBe(now.getFullYear());
  });

  it("starts with empty hours", () => {
    const { result } = renderHook(() => useTimesheetState());
    expect(result.current.hours).toEqual({});
  });

  it("handles valid hour changes", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "8"));
    expect(result.current.hours[1]).toBe("8");
  });

  it("rejects hour values greater than 24", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "25"));
    expect(result.current.hours[1]).toBeUndefined();
  });

  it("rejects non-numeric values", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "abc"));
    expect(result.current.hours[1]).toBeUndefined();
  });

  it("allows decimal values up to 2 places", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "7.5"));
    expect(result.current.hours[1]).toBe("7.5");
    act(() => result.current.handleHourChange(2, "7.25"));
    expect(result.current.hours[2]).toBe("7.25");
  });

  it("deletes entry when value is empty or zero", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "8"));
    expect(result.current.hours[1]).toBe("8");
    act(() => result.current.handleHourChange(1, ""));
    expect(result.current.hours[1]).toBeUndefined();
  });

  it("computes totalHours correctly", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "8"));
    act(() => result.current.handleHourChange(2, "6"));
    expect(result.current.totalHours).toBe(14);
  });

  it("computes totalAmount from hours and rate", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.setHourlyRate("100"));
    act(() => result.current.handleHourChange(1, "8"));
    act(() => result.current.handleHourChange(2, "6"));
    expect(result.current.totalAmount).toBe(1400);
  });

  it("computes workedDays correctly", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "8"));
    act(() => result.current.handleHourChange(2, "6"));
    act(() => result.current.handleHourChange(3, "4"));
    expect(result.current.workedDays).toBe(3);
  });

  it("clears all hours", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "8"));
    act(() => result.current.handleHourChange(2, "6"));
    act(() => result.current.clearAll());
    expect(result.current.hours).toEqual({});
    expect(result.current.totalHours).toBe(0);
  });

  it("fills weekdays with specified hours", () => {
    const { result } = renderHook(() => useTimesheetState());
    // Set to January 2026 (starts on Thursday)
    act(() => result.current.setMonth(0));
    act(() => result.current.setYear(2026));
    act(() => result.current.fillWeekdays("8"));

    // Day 1 is Thursday (weekday) - should have hours
    expect(result.current.hours[1]).toBe("8");
    // Day 3 is Saturday - should NOT have hours
    expect(result.current.hours[3]).toBeUndefined();
    // Day 4 is Sunday - should NOT have hours
    expect(result.current.hours[4]).toBeUndefined();
    // Day 5 is Monday - should have hours
    expect(result.current.hours[5]).toBe("8");
  });

  it("clears hours when month changes", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "8"));
    expect(result.current.hours[1]).toBe("8");
    act(() => result.current.setMonth(5));
    expect(result.current.hours).toEqual({});
  });

  it("clears hours when year changes", () => {
    const { result } = renderHook(() => useTimesheetState());
    act(() => result.current.handleHourChange(1, "8"));
    expect(result.current.hours[1]).toBe("8");
    act(() => result.current.setYear(2025));
    expect(result.current.hours).toEqual({});
  });

  it("identifies weekends correctly", () => {
    const { result } = renderHook(() => useTimesheetState());
    // Set to January 2026
    act(() => result.current.setMonth(0));
    act(() => result.current.setYear(2026));
    // Day 3 is Saturday, Day 4 is Sunday
    expect(result.current.isWeekend(3)).toBe(true);
    expect(result.current.isWeekend(4)).toBe(true);
    // Day 1 is Thursday
    expect(result.current.isWeekend(1)).toBe(false);
    // null returns false
    expect(result.current.isWeekend(null)).toBe(false);
  });

  it("provides year options around current year", () => {
    const { result } = renderHook(() => useTimesheetState());
    const currentYear = new Date().getFullYear();
    expect(result.current.yearOptions).toEqual([
      currentYear - 2,
      currentYear - 1,
      currentYear,
      currentYear + 1,
    ]);
  });
});
