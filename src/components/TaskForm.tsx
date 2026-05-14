import { useState, useEffect, useRef } from "react";
import { BoardAction } from "../types";

interface TaskFormProps {
  dispatch: (action: BoardAction) => void;
  toast: { add: (msg: string, type?: "success" | "danger") => void };
}

function formInput(hasError: boolean) {
  return {
    width: "100%", border: `1.5px solid ${hasError ? "#fca5a5" : "#e5e8f0"}`,
    borderRadius: 10, padding: "10px 14px", fontSize: 14, marginBottom: 14,
    boxSizing: "border-box" as const, outline: "none", fontFamily: "inherit", color: "#0f172a",
    background: "#fff", transition: "all 0.2s",
  };
}

export function TaskForm({ dispatch, toast }: TaskFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const submit = () => {
    if (!title.trim()) { setError("Task title is required"); return; }
    dispatch({ type: "ADD_TASK", payload: { title, description: desc } });
    toast.add("Task added successfully");
    setTitle(""); setDesc(""); setError(""); setOpen(false);
  };

  return (
    <div style={{ marginBottom: 0 }}>
      {!open ? (
        <button onClick={() => setOpen(true)} style={{
          width: "100%", padding: "13px 0", border: "1.5px dashed #cbd5e1",
          borderRadius: 12, background: "transparent", color: "#3b82f6",
          cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "inherit",
          transition: "all 0.2s",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(59,130,246,0.05)"; e.currentTarget.style.borderColor = "#3b82f6"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "#cbd5e1"; }}
        >
          + Add new task
        </button>
      ) : (
        <div style={{
          background: "#fafbfc", borderRadius: 12, padding: 18,
          border: "1.5px solid #e5e8f0", boxShadow: "0 4px 12px rgba(59,130,246,0.08)"
        }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#475569", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Task Title</label>
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => { setTitle(e.target.value); setError(""); }}
            placeholder="Enter task title..."
            style={formInput(error.length > 0)}
            onKeyDown={(e) => { if (e.key === "Enter") submit(); if (e.key === "Escape") setOpen(false); }}
          />
          {error && <p style={{ margin: "-8px 0 12px", fontSize: 12, color: "#ef4444", fontWeight: 500 }}>⚠ {error}</p>}
          
          <label style={{ fontSize: 12, fontWeight: 600, color: "#475569", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Description (Optional)</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Add more details..."
            rows={3}
            style={{ ...formInput(false), resize: "vertical", minHeight: "90px" }}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={submit} style={{
              flex: 1, padding: "11px 0", border: "none", borderRadius: 10,
              background: "#3b82f6", color: "#fff", cursor: "pointer",
              fontSize: 14, fontWeight: 600, fontFamily: "inherit",
              transition: "all 0.2s", boxShadow: "0 4px 12px rgba(59,130,246,0.2)",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#2563eb"; e.currentTarget.style.boxShadow = "0 6px 16px rgba(59,130,246,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#3b82f6"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(59,130,246,0.2)"; }}
            >Create task</button>
            <button onClick={() => { setOpen(false); setTitle(""); setDesc(""); setError(""); }} style={{
              padding: "11px 16px", border: "1.5px solid #e5e8f0", borderRadius: 10,
              background: "#fff", color: "#64748b", cursor: "pointer",
              fontSize: 14, fontFamily: "inherit", transition: "all 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#f8f9fb"; e.currentTarget.style.borderColor = "#d1d5db"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#e5e8f0"; }}
            >Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
