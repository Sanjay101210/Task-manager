import { Toast as ToastType } from "../types";

export function Toast({ toasts, dark }: { toasts: ToastType[]; dark: boolean }) {
  return (
    <div style={{
      position: "fixed", bottom: 32, right: 32, zIndex: 9999,
      display: "flex", flexDirection: "column", gap: 12, pointerEvents: "none"
    }}>
      {toasts.map((t) => (
        <div key={t.id} style={{
          background: t.type === "danger" ? (dark ? "#7f1d1d" : "#fee2e2") : (dark ? "#064e3b" : "#ecfdf5"),
          border: `1px solid ${t.type === "danger" ? (dark ? "#b91c1c" : "#fca5a5") : (dark ? "#059669" : "#a7f3d0")}`,
          color: t.type === "danger" ? (dark ? "#fecaca" : "#991b1b") : (dark ? "#d1fae5" : "#065f46"),
          borderRadius: 12, padding: "12px 16px",
          fontSize: 13, fontWeight: 500, boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          animation: "slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          maxWidth: 320,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <span style={{ fontSize: 16 }}>{t.type === "danger" ? "✕" : "✓"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}
