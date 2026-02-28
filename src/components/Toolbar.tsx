import { Calendar, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export type ViewMode = "edit" | "preview";

interface ToolbarProps {
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onPrint: () => void;
}

export function Toolbar({ view, onViewChange, onPrint }: ToolbarProps) {
  return (
    <div className="no-print sticky top-0 z-50 flex items-center justify-between gap-4 border-b bg-foreground px-6 py-3">
      <div className="flex items-center gap-2.5">
        <Calendar className="size-5 text-accent" />
        <span className="text-[15px] font-semibold tracking-tight text-accent">
          Timesheet Generator
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onViewChange("edit")}
          className={
            view === "edit"
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
              : "text-text-muted hover:text-accent hover:bg-transparent"
          }
        >
          Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onViewChange("preview")}
          className={
            view === "preview"
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
              : "text-text-muted hover:text-accent hover:bg-transparent"
          }
        >
          Preview
        </Button>

        <Separator orientation="vertical" className="mx-1 h-5 bg-[#3a3936]" />

        <Button
          size="sm"
          onClick={onPrint}
          className="bg-accent text-accent-foreground hover:bg-accent/80 font-semibold"
        >
          <Download className="size-3.5" />
          Export PDF
        </Button>
      </div>
    </div>
  );
}
