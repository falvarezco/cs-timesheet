import { useState, useMemo, useCallback } from "react";
import { getDaysInMonth, getDayOfWeek, getWeeksOfMonth } from "@/utils/calendar";

export interface TimesheetState {
  month: number;
  year: number;
  clientName: string;
  contractorName: string;
  hourlyRate: string;
  hours: Record<number, string>;
  setMonth: (month: number) => void;
  setYear: (year: number) => void;
  setClientName: (name: string) => void;
  setContractorName: (name: string) => void;
  setHourlyRate: (rate: string) => void;
  weeks: (number | null)[][];
  totalHours: number;
  totalAmount: number;
  workedDays: number;
  yearOptions: number[];
  handleHourChange: (day: number, value: string) => void;
  clearAll: () => void;
  fillWeekdays: (defaultHours?: string) => void;
  isWeekend: (day: number | null) => boolean;
}

export function useTimesheetState(): TimesheetState {
  const now = new Date();
  const [month, setMonthRaw] = useState(now.getMonth());
  const [year, setYearRaw] = useState(now.getFullYear());
  const [clientName, setClientName] = useState("");
  const [contractorName, setContractorName] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [hours, setHours] = useState<Record<number, string>>({});

  const setMonth = useCallback((m: number) => {
    setMonthRaw(m);
    setHours({});
  }, []);

  const setYear = useCallback((y: number) => {
    setYearRaw(y);
    setHours({});
  }, []);

  const weeks = useMemo(() => getWeeksOfMonth(year, month), [year, month]);

  const totalHours = useMemo(() => {
    return Object.values(hours).reduce(
      (sum, h) => sum + (parseFloat(h) || 0),
      0,
    );
  }, [hours]);

  const totalAmount = useMemo(() => {
    return totalHours * (parseFloat(hourlyRate) || 0);
  }, [totalHours, hourlyRate]);

  const workedDays = useMemo(() => {
    return Object.values(hours).filter((h) => parseFloat(h) > 0).length;
  }, [hours]);

  const yearOptions = useMemo(() => {
    const opts: number[] = [];
    for (let y = now.getFullYear() - 2; y <= now.getFullYear() + 1; y++) {
      opts.push(y);
    }
    return opts;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleHourChange = useCallback((day: number, value: string) => {
    if (
      value === "" ||
      (/^\d*\.?\d{0,2}$/.test(value) && parseFloat(value) <= 24)
    ) {
      setHours((prev) => {
        const next = { ...prev };
        if (value === "" || value === "0") {
          delete next[day];
        } else {
          next[day] = value;
        }
        return next;
      });
    }
  }, []);

  const clearAll = useCallback(() => {
    setHours({});
  }, []);

  const fillWeekdays = useCallback(
    (defaultHours = "8") => {
      const totalDays = getDaysInMonth(year, month);
      const newHours: Record<number, string> = {};
      for (let day = 1; day <= totalDays; day++) {
        const dow = getDayOfWeek(year, month, day);
        if (dow !== 0 && dow !== 6) {
          newHours[day] = defaultHours;
        }
      }
      setHours(newHours);
    },
    [year, month],
  );

  const isWeekend = useCallback(
    (day: number | null): boolean => {
      if (day === null) return false;
      const dow = getDayOfWeek(year, month, day);
      return dow === 0 || dow === 6;
    },
    [year, month],
  );

  return {
    month,
    year,
    clientName,
    contractorName,
    hourlyRate,
    hours,
    setMonth,
    setYear,
    setClientName,
    setContractorName,
    setHourlyRate,
    weeks,
    totalHours,
    totalAmount,
    workedDays,
    yearOptions,
    handleHourChange,
    clearAll,
    fillWeekdays,
    isWeekend,
  };
}
