import { useRef, useState } from "react";
import { useTimesheetState } from "@/hooks/useTimesheetState";
import { Toolbar, type ViewMode } from "@/components/Toolbar";
import { DetailsForm } from "@/components/DetailsForm";
import { QuickActions } from "@/components/QuickActions";
import { CalendarGrid } from "@/components/CalendarGrid";
import { Summary } from "@/components/Summary";
import { PrintView } from "@/components/PrintView";

export function TimesheetGenerator() {
  const state = useTimesheetState();
  const [view, setView] = useState<ViewMode>("edit");
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const printViewProps = {
    month: state.month,
    year: state.year,
    clientName: state.clientName,
    contractorName: state.contractorName,
    hourlyRate: state.hourlyRate,
    hours: state.hours,
    totalHours: state.totalHours,
    totalAmount: state.totalAmount,
    workedDays: state.workedDays,
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Toolbar view={view} onViewChange={setView} onPrint={handlePrint} />

      <div className="mx-auto max-w-[860px] px-5 pb-16 pt-8">
        {view === "edit" && (
          <div className="no-print space-y-5">
            <DetailsForm
              clientName={state.clientName}
              contractorName={state.contractorName}
              month={state.month}
              year={state.year}
              hourlyRate={state.hourlyRate}
              yearOptions={state.yearOptions}
              onClientNameChange={state.setClientName}
              onContractorNameChange={state.setContractorName}
              onMonthChange={state.setMonth}
              onYearChange={state.setYear}
              onHourlyRateChange={state.setHourlyRate}
            />

            <QuickActions
              onFillWeekdays={state.fillWeekdays}
              onClearAll={state.clearAll}
            />

            <CalendarGrid
              month={state.month}
              year={state.year}
              weeks={state.weeks}
              hours={state.hours}
              onHourChange={state.handleHourChange}
              isWeekend={state.isWeekend}
            />

            <Summary
              workedDays={state.workedDays}
              totalHours={state.totalHours}
              hourlyRate={state.hourlyRate}
              totalAmount={state.totalAmount}
            />
          </div>
        )}

        {view === "preview" && (
          <PrintView ref={printRef} {...printViewProps} />
        )}

        {/* Hidden print view when in edit mode */}
        {view === "edit" && (
          <div className="absolute -left-[9999px] top-0">
            <PrintView ref={printRef} {...printViewProps} />
          </div>
        )}
      </div>

      {/* Print-only view */}
      <div className="print-only hidden">
        <PrintView {...printViewProps} />
      </div>
    </div>
  );
}
