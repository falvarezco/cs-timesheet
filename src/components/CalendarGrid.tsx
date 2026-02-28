import { cn } from "@/lib/utils";
import { MONTHS, DAYS } from "@/constants/calendar";

interface CalendarGridProps {
  month: number;
  year: number;
  weeks: (number | null)[][];
  hours: Record<number, string>;
  onHourChange: (day: number, value: string) => void;
  isWeekend: (day: number | null) => boolean;
}

export function CalendarGrid({
  month,
  year,
  weeks,
  hours,
  onHourChange,
  isWeekend,
}: CalendarGridProps) {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <div className="flex items-baseline justify-between px-7 pb-3 pt-4">
        <div className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          {MONTHS[month]} {year}
        </div>
        <div className="text-xs text-text-muted">
          Click any cell to enter hours
        </div>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            {DAYS.map((d) => (
              <th
                key={d}
                className={cn(
                  "border-y bg-surface-alt py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.08em]",
                  d === "Sun" || d === "Sat"
                    ? "text-weekend-foreground"
                    : "text-text-muted",
                )}
              >
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wi) => (
            <tr key={wi}>
              {week.map((day, di) => (
                <td
                  key={di}
                  className={cn(
                    "h-[72px] p-0 align-top",
                    wi < weeks.length - 1 && "border-b",
                    di < 6 && "border-r",
                    day === null
                      ? "bg-surface-alt"
                      : isWeekend(day)
                        ? "bg-weekend"
                        : "bg-card",
                  )}
                >
                  {day !== null && (
                    <div className="flex h-full flex-col px-2 py-1.5">
                      <span
                        className={cn(
                          "mb-1 text-[11px] font-medium",
                          isWeekend(day)
                            ? "text-weekend-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        {day}
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={hours[day] ?? ""}
                        onChange={(e) => onHourChange(day, e.target.value)}
                        placeholder="—"
                        className={cn(
                          "w-full flex-1 border-none bg-transparent p-0 text-center font-mono text-base font-medium outline-none caret-primary",
                          hours[day]
                            ? "text-foreground"
                            : "text-text-muted",
                        )}
                      />
                    </div>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
