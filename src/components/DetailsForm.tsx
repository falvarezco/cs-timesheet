import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MONTHS } from "@/constants/calendar";

interface DetailsFormProps {
  clientName: string;
  contractorName: string;
  month: number;
  year: number;
  hourlyRate: string;
  yearOptions: number[];
  onClientNameChange: (value: string) => void;
  onContractorNameChange: (value: string) => void;
  onMonthChange: (value: number) => void;
  onYearChange: (value: number) => void;
  onHourlyRateChange: (value: string) => void;
}

export function DetailsForm({
  clientName,
  contractorName,
  month,
  year,
  hourlyRate,
  yearOptions,
  onClientNameChange,
  onContractorNameChange,
  onMonthChange,
  onYearChange,
  onHourlyRateChange,
}: DetailsFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
              Client Name
            </Label>
            <Input
              value={clientName}
              onChange={(e) => onClientNameChange(e.target.value)}
              placeholder="e.g. Acme Corp"
              className="bg-background"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
              Contractor Name
            </Label>
            <Input
              value={contractorName}
              onChange={(e) => onContractorNameChange(e.target.value)}
              placeholder="e.g. Felipe Muñoz"
              className="bg-background"
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1 space-y-1.5">
              <Label className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                Month
              </Label>
              <Select
                value={String(month)}
                onValueChange={(v) => onMonthChange(parseInt(v))}
              >
                <SelectTrigger className="w-full bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m, i) => (
                    <SelectItem key={i} value={String(i)}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 space-y-1.5">
              <Label className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                Year
              </Label>
              <Select
                value={String(year)}
                onValueChange={(v) => onYearChange(parseInt(v))}
              >
                <SelectTrigger className="w-full bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {yearOptions.map((y) => (
                    <SelectItem key={y} value={String(y)}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
              Hourly Rate (USD)
            </Label>
            <Input
              value={hourlyRate}
              onChange={(e) => {
                const v = e.target.value;
                if (v === "" || /^\d*\.?\d{0,2}$/.test(v))
                  onHourlyRateChange(v);
              }}
              placeholder="e.g. 75.00"
              className="bg-background font-mono"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
