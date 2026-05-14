import { useEffect, useState } from "react";
import { 
  Toast, Column, DarkToggle 
} from "./components";
import { useLocalStorage, useToast } from "./hooks";
import { boardReducer, initialState } from "./reducer";
import { COLUMNS } from "./constants";

export default function FlowApp() {
  const [board, dispatch] = useLocalStorage("flow-board", boardReducer, initialState);
  const toast = useToast();
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("flow-dark") === "1"; } catch { return false; }
  });

  useEffect(() => {
    try { localStorage.setItem("flow-dark", dark ? "1" : "0"); } catch {}
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  const totalTasks = board.todo.length + board.inprogress.length + board.done.length;
  const donePercent = totalTasks === 0 ? 0 : Math.round((board.done.length / totalTasks) * 100);

  const bg = dark ? "#0a0e27" : "#f8f9fb";
  const cardBg = dark ? "#141829" : "#ffffff";
  const textPrimary = dark ? "#f0f4f8" : "#0f172a";
  const textSecondary = dark ? "#cbd5e1" : "#475569";
  const textMuted = dark ? "#94a3b8" : "#71879c";
  const borderColor = dark ? "#293548" : "#e5e8f0";
  const accentPrimary = "#3b82f6";
  const accentSuccess = "#10b981";

  return (
    <div style={{ minHeight: "100vh", background: bg, fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif", paddingBottom: 40 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        @keyframes slideIn { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-thumb { background: ${dark ? '#475569' : '#cbd5e1'}; border-radius: 99px; }
        ::-webkit-scrollbar-track { background: transparent; }
        button:focus-visible { outline: 2px solid ${accentPrimary}; outline-offset: 2px; }
        input:focus, textarea:focus { border-color: ${accentPrimary} !important; box-shadow: 0 0 0 3px rgba(59,130,246,0.12); }
      `}</style>

      {/* Header */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: dark ? "rgba(10,14,39,0.95)" : "rgba(248,249,251,0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${borderColor}`,
        padding: "0 32px",
      }}>
        <div style={{
          maxWidth: 1400, margin: "0 auto", height: 72,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg, ${accentPrimary}, #06b6d4)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 800, fontSize: 18, flexShrink: 0,
              boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
            }}>F</div>
            <div>
              <h1 style={{ margin: 0, fontWeight: 800, fontSize: 24, color: textPrimary, letterSpacing: "-0.02em" }}>Flow</h1>
              <p style={{ margin: "2px 0 0", fontSize: 11, color: textMuted, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>Task Management</p>
            </div>
            {totalTasks > 0 && (
              <div style={{
                marginLeft: 24, paddingLeft: 24, borderLeft: `1px solid ${borderColor}`,
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <div style={{ textAlign: "right" as const }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: textPrimary }}>{donePercent}%</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: textMuted, fontWeight: 500 }}>Completed</p>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {totalTasks > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, paddingRight: 16, borderRight: `1px solid ${borderColor}` }}>
                <div>
                  <p style={{ margin: 0, fontSize: 12, color: textMuted, fontWeight: 500 }}>Progress</p>
                  <div style={{ marginTop: 6, width: 120, height: 6, background: borderColor, borderRadius: 99, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", width: `${donePercent}%`,
                      background: `linear-gradient(90deg, ${accentPrimary}, ${accentSuccess})`,
                      borderRadius: 99, transition: "width 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    }} />
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: 11, color: textMuted, fontWeight: 500 }}>{board.done.length}/{totalTasks} tasks</p>
                </div>
              </div>
            )}
            <DarkToggle dark={dark} onToggle={() => setDark((d) => !d)} />
          </div>
        </div>
      </header>

      {/* Board */}
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 32px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
          gap: 24,
          alignItems: "start",
        }}>
          {COLUMNS.map((col) => (
            <Column
              key={col.key}
              col={col}
              tasks={board[col.key]}
              dispatch={dispatch}
              toast={toast}
              dark={dark}
              textPrimary={textPrimary}
              textMuted={textMuted}
              borderColor={borderColor}
              cardBg={cardBg}
            />
          ))}
        </div>
      </main>

      <Toast toasts={toast.toasts} dark={dark} />
    </div>
  );
}
