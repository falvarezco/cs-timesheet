# ⏱️ Timesheet Generator

A clean, simple tool for generating monthly timesheets. Fill in your hours, preview the result, and export to PDF — all from the browser.

![Timesheet Generator preview](docs/preview.png)

## Getting Started

```bash
npm install
npm run dev
```

That's it! Open the URL Vite gives you and start filling in your timesheet.

## What It Does

- **Interactive calendar** — click any day to enter hours worked
- **Quick fill** — fill all weekdays with 8h (or 6h) in one click
- **Live summary** — see total hours, days worked, and amount due update as you type
- **Preview & export** — switch to preview mode to see the print layout, then export as PDF

## Tech Stack

| Tool | What it does |
|------|-------------|
| [Vite](https://vite.dev) | Build tool & dev server |
| [React 19](https://react.dev) + TypeScript | UI framework |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling |
| [shadcn/ui](https://ui.shadcn.com) | Component primitives |
| [Vitest](https://vitest.dev) | Testing |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm test` | Run all tests |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
src/
├── components/       # UI components (+ shadcn primitives in ui/)
├── constants/        # Static data (months, days)
├── hooks/            # useTimesheetState — all app logic lives here
├── utils/            # Pure helpers (calendar math, currency formatting)
├── lib/              # Shared utilities (cn helper)
├── __tests__/        # Integration tests
└── globals.css       # Tailwind config + theme tokens
```

## Theming

The app uses CSS custom properties for theming. Light mode works out of the box, and dark mode is ready to go — just add the `dark` class to `<html>`. All theme tokens live in `src/globals.css`.
