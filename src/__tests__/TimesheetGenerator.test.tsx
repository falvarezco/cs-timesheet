import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TimesheetGenerator } from "@/components/TimesheetGenerator";

describe("TimesheetGenerator", () => {
  it("renders the toolbar with title", () => {
    render(<TimesheetGenerator />);
    expect(screen.getByText("Timesheet Generator")).toBeInTheDocument();
  });

  it("renders edit mode by default with details form", () => {
    render(<TimesheetGenerator />);
    expect(screen.getByText("Details")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("e.g. Acme Corp"),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("e.g. Felipe Muñoz"),
    ).toBeInTheDocument();
  });

  it("renders quick action buttons", () => {
    render(<TimesheetGenerator />);
    expect(
      screen.getByRole("button", { name: /Fill weekdays \(8h\)/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Fill weekdays \(6h\)/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Clear all/i }),
    ).toBeInTheDocument();
  });

  it("shows summary with initial zero values", () => {
    render(<TimesheetGenerator />);
    // Multiple "Days Worked" exist due to hidden PrintView instances — use getAllBy
    expect(screen.getAllByText("Days Worked").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Total Hours").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Amount Due").length).toBeGreaterThanOrEqual(1);
  });

  it("allows entering client name", async () => {
    const user = userEvent.setup();
    render(<TimesheetGenerator />);

    const input = screen.getByPlaceholderText("e.g. Acme Corp");
    await user.type(input, "Test Corp");
    expect(input).toHaveValue("Test Corp");
  });

  it("calls window.print when Export PDF is clicked", async () => {
    const user = userEvent.setup();
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => {});

    render(<TimesheetGenerator />);
    const exportBtn = screen.getByRole("button", { name: /Export PDF/i });
    await user.click(exportBtn);

    expect(printSpy).toHaveBeenCalledOnce();
    printSpy.mockRestore();
  });

  it("switches to preview mode", async () => {
    const user = userEvent.setup();
    render(<TimesheetGenerator />);

    const previewBtn = screen.getByRole("button", { name: "Preview" });
    await user.click(previewBtn);

    // Multiple "Timesheet" headings exist (visible preview + print-only) — use getAllBy
    expect(screen.getAllByText("Timesheet").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("No hours entered").length).toBeGreaterThanOrEqual(1);
  });
});
