# Timesheet Generator

A React + TypeScript app for generating monthly timesheets with interactive hour entry, live calculations, and print/PDF export.

## Tech Stack

- **Vite** — build tool and dev server
- **React 19** + **TypeScript** — UI framework
- **Tailwind CSS v4** — utility-first styling (`@tailwindcss/vite` plugin)
- **shadcn/ui** — component primitives (Button, Input, Label, Select, Table, Card, Separator)
- **Vitest** + **@testing-library/react** — testing
- **Fonts**: Google Fonts (DM Sans, JetBrains Mono) loaded via `index.html`

## Commands

- `npm run dev` — start dev server
- `npm run build` — TypeScript check + production build
- `npm test` — run all tests once
- `npm run test:watch` — run tests in watch mode

## Project Structure

```
src/
  main.tsx                     # Entry point
  App.tsx                      # Root wrapper
  globals.css                  # Tailwind + CSS variable theme tokens
  constants/calendar.ts        # MONTHS, DAYS arrays
  utils/
    calendar.ts                # getDaysInMonth, getDayOfWeek, getWeeksOfMonth
    format.ts                  # formatCurrency
  lib/utils.ts                 # cn() helper (shadcn standard)
  hooks/useTimesheetState.ts   # All timesheet state, derived values, handlers
  components/
    ui/                        # shadcn-managed components (do not hand-edit)
    TimesheetGenerator.tsx     # Root component (thin shell)
    Toolbar.tsx                # Sticky bar: Edit/Preview/Export PDF
    DetailsForm.tsx            # Client, contractor, month, year, rate inputs
    QuickActions.tsx            # Fill weekdays / Clear all buttons
    CalendarGrid.tsx           # Month calendar table with hour inputs
    Summary.tsx                # Live stats bar (days, hours, rate, amount)
    SummaryItem.tsx            # Label + value display
    PrintView.tsx              # Print/PDF layout (forwardRef)
  __tests__/
    TimesheetGenerator.test.tsx  # Integration test
```

## Conventions

- **camelCase** for variables/functions, **PascalCase** for components, **ALL_CAPS** for constants
- State lives in `useTimesheetState` hook; `view` state stays in `TimesheetGenerator`
- Styling: Tailwind utility classes + shadcn components. No inline `style={{}}` props.
- Theme: CSS custom properties in `globals.css` (`:root` for light, `.dark` for dark)
- Custom domain tokens beyond shadcn defaults: `--weekend`, `--weekend-foreground`, `--surface-alt`, `--border-strong`, `--accent-muted`, `--text-muted`
- Tests colocated with source (`*.test.ts` next to source files); integration tests in `__tests__/`
- `components/ui/` is managed by shadcn CLI — do not hand-edit
