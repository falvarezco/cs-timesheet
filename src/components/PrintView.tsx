import { forwardRef } from "react";
import { MONTHS } from "@/constants/calendar";
import { getDaysInMonth } from "@/utils/calendar";
import { formatCurrency } from "@/utils/format";

export interface PrintViewProps {
  month: number;
  year: number;
  clientName: string;
  contractorName: string;
  hourlyRate: string;
  hours: Record<number, string>;
  totalHours: number;
  totalAmount: number;
  workedDays: number;
}

export const PrintView = forwardRef<HTMLDivElement, PrintViewProps>(
  function PrintView(
    {
      month,
      year,
      clientName,
      contractorName,
      hourlyRate,
      hours,
      totalHours,
      totalAmount,
      workedDays,
    },
    ref,
  ) {
    const lineItems: { date: string; hours: number }[] = [];
    const totalDays = getDaysInMonth(year, month);
    for (let day = 1; day <= totalDays; day++) {
      const h = hours[day];
      if (h && parseFloat(h) > 0) {
        const date = new Date(year, month, day);
        lineItems.push({
          date: date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          hours: parseFloat(h),
        });
      }
    }

    return (
      <div
        ref={ref}
        className="print-container mx-auto max-w-[860px] rounded-lg border bg-card p-12 shadow-sm font-sans text-foreground"
      >
        {/* Header */}
        <div className="mb-10 flex items-start justify-between border-b-2 border-foreground pb-6">
          <div>
            <h1 className="m-0 text-[28px] font-bold tracking-tight text-foreground">
              Timesheet
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {MONTHS[month]} {year}
            </p>
          </div>
          <div className="text-right text-[13px] leading-[1.8] text-muted-foreground">
            <div>
              <span className="text-text-muted">Client:</span>{" "}
              <strong className="text-foreground">{clientName || "—"}</strong>
            </div>
            <div>
              <span className="text-text-muted">Contractor:</span>{" "}
              <strong className="text-foreground">
                {contractorName || "—"}
              </strong>
            </div>
            <div>
              <span className="text-text-muted">Rate:</span>{" "}
              <strong className="font-mono text-foreground">
                {hourlyRate
                  ? `${formatCurrency(parseFloat(hourlyRate))}/hr`
                  : "—"}
              </strong>
            </div>
          </div>
        </div>

        {/* Time Entries Table */}
        <table className="mb-8 w-full border-collapse">
          <thead>
            <tr>
              <th className="border-b bg-background px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                Date
              </th>
              <th className="border-b bg-background px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                Hours
              </th>
            </tr>
          </thead>
          <tbody>
            {lineItems.length === 0 ? (
              <tr>
                <td
                  colSpan={2}
                  className="px-4 py-8 text-center text-[13px] italic text-text-muted"
                >
                  No hours entered
                </td>
              </tr>
            ) : (
              lineItems.map((item, i) => (
                <tr key={i}>
                  <td
                    className={`px-4 py-2.5 text-[13px] text-foreground ${
                      i === lineItems.length - 1
                        ? "border-b border-border-strong"
                        : "border-b border-surface-alt"
                    }`}
                  >
                    {item.date}
                  </td>
                  <td
                    className={`px-4 py-2.5 text-right font-mono text-[13px] font-medium text-foreground ${
                      i === lineItems.length - 1
                        ? "border-b border-border-strong"
                        : "border-b border-surface-alt"
                    }`}
                  >
                    {item.hours.toFixed(1)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Summary */}
        <div className="flex justify-end">
          <div className="w-[300px]">
            <div className="flex justify-between py-2 text-[13px] text-muted-foreground">
              <span>Days Worked</span>
              <span className="font-mono font-medium text-foreground">
                {workedDays}
              </span>
            </div>
            <div className="flex justify-between border-b py-2 text-[13px] text-muted-foreground">
              <span>Total Hours</span>
              <span className="font-mono font-medium text-foreground">
                {totalHours.toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between border-b py-2 text-[13px] text-muted-foreground">
              <span>Hourly Rate</span>
              <span className="font-mono font-medium text-foreground">
                {hourlyRate
                  ? formatCurrency(parseFloat(hourlyRate))
                  : "—"}
              </span>
            </div>
            <div className="flex justify-between pt-3.5 pb-1 text-[15px] font-bold text-foreground">
              <span>Amount Due</span>
              <span className="font-mono text-xl tracking-tight text-primary">
                {formatCurrency(totalAmount)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 border-t pt-4 text-center text-[11px] text-text-muted">
          Generated on{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>
    );
  },
);
