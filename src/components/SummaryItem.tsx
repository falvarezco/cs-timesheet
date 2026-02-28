interface SummaryItemProps {
  label: string;
  value: string | number;
}

export function SummaryItem({ label, value }: SummaryItemProps) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-text-muted mb-0.5">
        {label}
      </div>
      <div className="text-lg font-semibold font-mono text-foreground">
        {value}
      </div>
    </div>
  );
}
