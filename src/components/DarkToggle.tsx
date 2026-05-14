interface DarkToggleProps {
  dark: boolean;
  onToggle: () => void;
}

export function DarkToggle({ dark, onToggle }: DarkToggleProps) {
  return (
    <button onClick={onToggle} title="Toggle dark mode" style={{
      border: "1.5px solid #e5e8f0", borderRadius: 99, padding: "8px 16px",
      background: dark ? "#1e293b" : "#fff", cursor: "pointer",
      color: dark ? "#94a3b8" : "#64748b", fontSize: 13, fontFamily: "inherit",
      fontWeight: 600, transition: "all 0.2s",
      display: "flex", alignItems: "center", gap: 8,
      boxShadow: dark ? "0 2px 8px rgba(0,0,0,0.2)" : "none",
    }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = dark ? "#293548" : "#f8f9fb";
        e.currentTarget.style.borderColor = dark ? "#475569" : "#d1d5db";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = dark ? "#1e293b" : "#fff";
        e.currentTarget.style.borderColor = "#e5e8f0";
      }}
    >
      {dark ? "☀" : "◐"} {dark ? "Light" : "Dark"}
    </button>
  );
}
