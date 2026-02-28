import { Button } from "@/components/ui/button";

interface QuickActionsProps {
  onFillWeekdays: (hours: string) => void;
  onClearAll: () => void;
}

export function QuickActions({
  onFillWeekdays,
  onClearAll,
}: QuickActionsProps) {
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={() => onFillWeekdays("8")}>
        Fill weekdays (8h)
      </Button>
      <Button variant="outline" size="sm" onClick={() => onFillWeekdays("6")}>
        Fill weekdays (6h)
      </Button>
      <Button variant="destructive" size="sm" onClick={onClearAll}>
        Clear all
      </Button>
    </div>
  );
}
