import { useState, useMemo, useCallback, useRef } from "react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getDayOfWeek(year, month, day) {
  return new Date(year, month, day).getDay();
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

function getWeeksOfMonth(year, month) {
  const totalDays = getDaysInMonth(year, month);
  const weeks = [];
  let currentWeek = [];
  const firstDayOfWeek = getDayOfWeek(year, month, 1);

  for (let i = 0; i < firstDayOfWeek; i++) {
    currentWeek.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

// Styles
const styles = {
  fontImport: `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');
  `,
  printStyles: `
    @media print {
      body { margin: 0; padding: 0; background: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .no-print { display: none !important; }
      .print-only { display: block !important; }
      .print-container { 
        padding: 40px !important; 
        max-width: 100% !important; 
        box-shadow: none !important; 
        border-radius: 0 !important;
        background: white !important;
      }
      .print-container * { break-inside: avoid; }
    }
  `,
};

const theme = {
  bg: "#F8F7F4",
  surface: "#FFFFFF",
  surfaceAlt: "#F2F1ED",
  border: "#E4E2DB",
  borderStrong: "#D1CFC7",
  text: "#1A1918",
  textSecondary: "#6B6966",
  textMuted: "#9C9994",
  accent: "#2D5A27",
  accentLight: "#E8F0E7",
  accentMuted: "#4A7A44",
  weekend: "#FBF8F3",
  weekendText: "#B8B4AD",
  danger: "#C23B22",
  mono: "'JetBrains Mono', monospace",
  sans: "'DM Sans', system-ui, sans-serif",
};

export default function TimesheetGenerator() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [clientName, setClientName] = useState("");
  const [contractorName, setContractorName] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [hours, setHours] = useState({});
  const [view, setView] = useState("edit"); // "edit" or "preview"
  const printRef = useRef(null);

  const weeks = useMemo(() => getWeeksOfMonth(year, month), [year, month]);

  const totalHours = useMemo(() => {
    return Object.values(hours).reduce((sum, h) => sum + (parseFloat(h) || 0), 0);
  }, [hours]);

  const totalAmount = useMemo(() => {
    return totalHours * (parseFloat(hourlyRate) || 0);
  }, [totalHours, hourlyRate]);

  const workedDays = useMemo(() => {
    return Object.values(hours).filter((h) => parseFloat(h) > 0).length;
  }, [hours]);

  const handleHourChange = useCallback((day, value) => {
    if (value === "" || (/^\d*\.?\d{0,2}$/.test(value) && parseFloat(value) <= 24)) {
      setHours((prev) => {
        const next = { ...prev };
        if (value === "" || value === "0") {
          delete next[day];
        } else {
          next[day] = value;
        }
        return next;
      });
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const clearAll = () => {
    setHours({});
  };

  const fillWeekdays = (defaultHours = "8") => {
    const totalDays = getDaysInMonth(year, month);
    const newHours = {};
    for (let day = 1; day <= totalDays; day++) {
      const dow = getDayOfWeek(year, month, day);
      if (dow !== 0 && dow !== 6) {
        newHours[day] = defaultHours;
      }
    }
    setHours(newHours);
  };

  const isWeekend = (day) => {
    if (!day) return false;
    const dow = getDayOfWeek(year, month, day);
    return dow === 0 || dow === 6;
  };

  const yearOptions = [];
  for (let y = now.getFullYear() - 2; y <= now.getFullYear() + 1; y++) {
    yearOptions.push(y);
  }

  // --- Render ---
  return (
    <div style={{ background: theme.bg, minHeight: "100vh", fontFamily: theme.sans }}>
      <style>{styles.fontImport}{styles.printStyles}</style>

      {/* Toolbar - hidden on print */}
      <div
        className="no-print"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: theme.text,
          borderBottom: `1px solid ${theme.border}`,
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8F0E7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span style={{ color: theme.accentLight, fontWeight: 600, fontSize: 15, letterSpacing: "-0.01em" }}>
            Timesheet Generator
          </span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => setView("edit")}
            style={{
              padding: "7px 16px",
              borderRadius: 6,
              border: "none",
              fontSize: 13,
              fontWeight: 500,
              fontFamily: theme.sans,
              cursor: "pointer",
              background: view === "edit" ? theme.accent : "transparent",
              color: view === "edit" ? "#fff" : theme.textMuted,
              transition: "all 0.15s ease",
            }}
          >
            Edit
          </button>
          <button
            onClick={() => setView("preview")}
            style={{
              padding: "7px 16px",
              borderRadius: 6,
              border: "none",
              fontSize: 13,
              fontWeight: 500,
              fontFamily: theme.sans,
              cursor: "pointer",
              background: view === "preview" ? theme.accent : "transparent",
              color: view === "preview" ? "#fff" : theme.textMuted,
              transition: "all 0.15s ease",
            }}
          >
            Preview
          </button>
          <div style={{ width: 1, background: "#3a3936", margin: "0 4px" }} />
          <button
            onClick={handlePrint}
            style={{
              padding: "7px 18px",
              borderRadius: 6,
              border: "none",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: theme.sans,
              cursor: "pointer",
              background: theme.accentLight,
              color: theme.accent,
              transition: "all 0.15s ease",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export PDF
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 20px 60px" }}>

        {/* Edit Mode: Input Form */}
        {view === "edit" && (
          <div className="no-print">
            {/* Info Fields */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 10,
                padding: "24px 28px",
                marginBottom: 20,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 18 }}>
                Details
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="Client Name" value={clientName} onChange={setClientName} placeholder="e.g. Acme Corp" />
                <Field label="Contractor Name" value={contractorName} onChange={setContractorName} placeholder="e.g. Felipe Muñoz" />
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <label style={labelStyle}>Month</label>
                    <select value={month} onChange={(e) => { setMonth(parseInt(e.target.value)); setHours({}); }} style={{ ...inputStyle, cursor: "pointer" }}>
                      {MONTHS.map((m, i) => <option key={i} value={i}>{m}</option>)}
                    </select>
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={labelStyle}>Year</label>
                    <select value={year} onChange={(e) => { setYear(parseInt(e.target.value)); setHours({}); }} style={{ ...inputStyle, cursor: "pointer" }}>
                      {yearOptions.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <Field
                  label="Hourly Rate (USD)"
                  value={hourlyRate}
                  onChange={(v) => { if (v === "" || /^\d*\.?\d{0,2}$/.test(v)) setHourlyRate(v); }}
                  placeholder="e.g. 75.00"
                  mono
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              <QuickAction label="Fill weekdays (8h)" onClick={() => fillWeekdays("8")} />
              <QuickAction label="Fill weekdays (6h)" onClick={() => fillWeekdays("6")} />
              <QuickAction label="Clear all" onClick={clearAll} danger />
            </div>

            {/* Calendar Grid */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 10,
                overflow: "hidden",
              }}
            >
              <div style={{ padding: "16px 28px 12px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {MONTHS[month]} {year}
                </div>
                <div style={{ fontSize: 12, color: theme.textMuted }}>
                  Click any cell to enter hours
                </div>
              </div>

              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {DAYS.map((d) => (
                      <th
                        key={d}
                        style={{
                          padding: "10px 0",
                          fontSize: 11,
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: d === "Sun" || d === "Sat" ? theme.weekendText : theme.textMuted,
                          borderBottom: `1px solid ${theme.border}`,
                          borderTop: `1px solid ${theme.border}`,
                          background: theme.surfaceAlt,
                          textAlign: "center",
                        }}
                      >
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {weeks.map((week, wi) => (
                    <tr key={wi}>
                      {week.map((day, di) => (
                        <td
                          key={di}
                          style={{
                            borderBottom: wi < weeks.length - 1 ? `1px solid ${theme.border}` : "none",
                            borderRight: di < 6 ? `1px solid ${theme.border}` : "none",
                            padding: 0,
                            height: 72,
                            verticalAlign: "top",
                            background: day === null ? theme.surfaceAlt : isWeekend(day) ? theme.weekend : theme.surface,
                          }}
                        >
                          {day !== null && (
                            <div style={{ padding: "6px 8px", height: "100%", display: "flex", flexDirection: "column" }}>
                              <span style={{
                                fontSize: 11,
                                fontWeight: 500,
                                color: isWeekend(day) ? theme.weekendText : theme.textSecondary,
                                marginBottom: 4,
                              }}>
                                {day}
                              </span>
                              <input
                                type="text"
                                inputMode="decimal"
                                value={hours[day] || ""}
                                onChange={(e) => handleHourChange(day, e.target.value)}
                                placeholder="—"
                                style={{
                                  width: "100%",
                                  flex: 1,
                                  border: "none",
                                  outline: "none",
                                  background: "transparent",
                                  fontFamily: theme.mono,
                                  fontSize: 16,
                                  fontWeight: 500,
                                  color: hours[day] ? theme.text : theme.textMuted,
                                  textAlign: "center",
                                  padding: 0,
                                  caretColor: theme.accent,
                                }}
                              />
                            </div>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Live Summary */}
            <div
              style={{
                marginTop: 20,
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 10,
                padding: "20px 28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: 32 }}>
                <SummaryItem label="Days Worked" value={workedDays} />
                <SummaryItem label="Total Hours" value={totalHours.toFixed(1)} />
                <SummaryItem label="Rate" value={hourlyRate ? formatCurrency(parseFloat(hourlyRate)) : "—"} />
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Amount Due</div>
                <div style={{ fontSize: 26, fontWeight: 700, color: theme.accent, fontFamily: theme.mono, letterSpacing: "-0.02em" }}>
                  {formatCurrency(totalAmount)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Preview / Print View */}
        {view === "preview" && (
          <PrintView
            ref={printRef}
            month={month}
            year={year}
            clientName={clientName}
            contractorName={contractorName}
            hourlyRate={hourlyRate}
            hours={hours}
            totalHours={totalHours}
            totalAmount={totalAmount}
            workedDays={workedDays}
            weeks={weeks}
            isWeekend={isWeekend}
          />
        )}

        {/* Hidden print view when in edit mode */}
        {view === "edit" && (
          <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
            <PrintView
              ref={printRef}
              month={month}
              year={year}
              clientName={clientName}
              contractorName={contractorName}
              hourlyRate={hourlyRate}
              hours={hours}
              totalHours={totalHours}
              totalAmount={totalAmount}
              workedDays={workedDays}
              weeks={weeks}
              isWeekend={isWeekend}
            />
          </div>
        )}
      </div>

      {/* Print-only view */}
      <div className="print-only" style={{ display: "none" }}>
        <PrintView
          month={month}
          year={year}
          clientName={clientName}
          contractorName={contractorName}
          hourlyRate={hourlyRate}
          hours={hours}
          totalHours={totalHours}
          totalAmount={totalAmount}
          workedDays={workedDays}
          weeks={weeks}
          isWeekend={isWeekend}
        />
      </div>
    </div>
  );
}

/* --- Print View Component --- */
const PrintView = React.forwardRef(function PrintView(
  { month, year, clientName, contractorName, hourlyRate, hours, totalHours, totalAmount, workedDays, weeks, isWeekend },
  ref
) {
  // Build line items from hours
  const lineItems = [];
  const totalDays = getDaysInMonth(year, month);
  for (let day = 1; day <= totalDays; day++) {
    if (hours[day] && parseFloat(hours[day]) > 0) {
      const date = new Date(year, month, day);
      lineItems.push({
        date: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }),
        hours: parseFloat(hours[day]),
      });
    }
  }

  return (
    <div
      ref={ref}
      className="print-container"
      style={{
        background: "#fff",
        borderRadius: 10,
        padding: "48px 52px",
        fontFamily: "'DM Sans', system-ui, sans-serif",
        color: "#1A1918",
        maxWidth: 860,
        margin: "0 auto",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        border: "1px solid #E4E2DB",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40, paddingBottom: 24, borderBottom: "2px solid #1A1918" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", color: "#1A1918" }}>
            Timesheet
          </h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6966", fontWeight: 400 }}>
            {MONTHS[month]} {year}
          </p>
        </div>
        <div style={{ textAlign: "right", fontSize: 13, color: "#6B6966", lineHeight: 1.8 }}>
          <div><span style={{ color: "#9C9994" }}>Client:</span> <strong style={{ color: "#1A1918" }}>{clientName || "—"}</strong></div>
          <div><span style={{ color: "#9C9994" }}>Contractor:</span> <strong style={{ color: "#1A1918" }}>{contractorName || "—"}</strong></div>
          <div><span style={{ color: "#9C9994" }}>Rate:</span> <strong style={{ color: "#1A1918", fontFamily: "'JetBrains Mono', monospace" }}>{hourlyRate ? formatCurrency(parseFloat(hourlyRate)) : "—"}/hr</strong></div>
        </div>
      </div>

      {/* Time Entries Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 32 }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "10px 16px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9C9994", borderBottom: "1px solid #E4E2DB", background: "#F8F7F4" }}>
              Date
            </th>
            <th style={{ textAlign: "right", padding: "10px 16px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9C9994", borderBottom: "1px solid #E4E2DB", background: "#F8F7F4" }}>
              Hours
            </th>
          </tr>
        </thead>
        <tbody>
          {lineItems.length === 0 ? (
            <tr>
              <td colSpan={2} style={{ padding: "32px 16px", textAlign: "center", color: "#9C9994", fontSize: 13, fontStyle: "italic" }}>
                No hours entered
              </td>
            </tr>
          ) : (
            lineItems.map((item, i) => (
              <tr key={i}>
                <td style={{ padding: "10px 16px", fontSize: 13, color: "#1A1918", borderBottom: `1px solid ${i === lineItems.length - 1 ? "#D1CFC7" : "#F2F1ED"}` }}>
                  {item.date}
                </td>
                <td style={{ padding: "10px 16px", fontSize: 13, fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, color: "#1A1918", textAlign: "right", borderBottom: `1px solid ${i === lineItems.length - 1 ? "#D1CFC7" : "#F2F1ED"}` }}>
                  {item.hours.toFixed(1)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Summary */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{ width: 300 }}>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 13, color: "#6B6966" }}>
            <span>Days Worked</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, color: "#1A1918" }}>{workedDays}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 13, color: "#6B6966", borderBottom: "1px solid #E4E2DB" }}>
            <span>Total Hours</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, color: "#1A1918" }}>{totalHours.toFixed(1)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 13, color: "#6B6966", borderBottom: "1px solid #E4E2DB" }}>
            <span>Hourly Rate</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, color: "#1A1918" }}>{hourlyRate ? formatCurrency(parseFloat(hourlyRate)) : "—"}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 4px", fontSize: 15, fontWeight: 700, color: "#1A1918" }}>
            <span>Amount Due</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 20, letterSpacing: "-0.02em", color: "#2D5A27" }}>
              {formatCurrency(totalAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: 48, paddingTop: 16, borderTop: "1px solid #E4E2DB", fontSize: 11, color: "#9C9994", textAlign: "center" }}>
        Generated on {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
      </div>
    </div>
  );
});

/* --- Shared Sub-components --- */

const labelStyle = {
  display: "block",
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "#6B6966",
  marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  fontSize: 14,
  fontFamily: "'DM Sans', system-ui, sans-serif",
  border: "1px solid #E4E2DB",
  borderRadius: 6,
  background: "#F8F7F4",
  color: "#1A1918",
  outline: "none",
  transition: "border-color 0.15s ease",
  boxSizing: "border-box",
};

function Field({ label, value, onChange, placeholder, mono }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          ...inputStyle,
          fontFamily: mono ? "'JetBrains Mono', monospace" : "'DM Sans', system-ui, sans-serif",
        }}
        onFocus={(e) => e.target.style.borderColor = "#2D5A27"}
        onBlur={(e) => e.target.style.borderColor = "#E4E2DB"}
      />
    </div>
  );
}

function QuickAction({ label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "7px 14px",
        fontSize: 12,
        fontWeight: 500,
        fontFamily: "'DM Sans', system-ui, sans-serif",
        border: `1px solid ${danger ? "#EACDC8" : "#E4E2DB"}`,
        borderRadius: 6,
        background: danger ? "#FDF5F4" : "#FFFFFF",
        color: danger ? "#C23B22" : "#6B6966",
        cursor: "pointer",
        transition: "all 0.15s ease",
      }}
      onMouseEnter={(e) => {
        e.target.style.background = danger ? "#F9ECEA" : "#F2F1ED";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = danger ? "#FDF5F4" : "#FFFFFF";
      }}
    >
      {label}
    </button>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#9C9994", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>
        {label}
      </div>
      <div style={{ fontSize: 18, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: "#1A1918" }}>
        {value}
      </div>
    </div>
  );
}
