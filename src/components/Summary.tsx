import { Card, CardContent } from "@/components/ui/card";
import { SummaryItem } from "@/components/SummaryItem";
import { formatCurrency } from "@/utils/format";

interface SummaryProps {
  workedDays: number;
  totalHours: number;
  hourlyRate: string;
  totalAmount: number;
}

export function Summary({
  workedDays,
  totalHours,
  hourlyRate,
  totalAmount,
}: SummaryProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between">
        <div className="flex gap-8">
          <SummaryItem label="Days Worked" value={workedDays} />
          <SummaryItem label="Total Hours" value={totalHours.toFixed(1)} />
          <SummaryItem
            label="Rate"
            value={
              hourlyRate ? formatCurrency(parseFloat(hourlyRate)) : "—"
            }
          />
        </div>
        <div className="text-right">
          <div className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-text-muted">
            Amount Due
          </div>
          <div className="font-mono text-[26px] font-bold tracking-tight text-primary">
            {formatCurrency(totalAmount)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
