import { useState } from "react";
import { Task } from "../types";

interface EditModalProps {
  task: Task;
  onSave: (title: string, description: string) => void;
  onClose: () => void;
}

export function EditModal({ task, onSave, onClose }: EditModalProps) {
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.description);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave(title, desc);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(15,15,20,0.65)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 16, backdropFilter: "blur(4px)",
    }} onClick={onClose}>
      <div style={{
        background: "#fff", borderRadius: 16, padding: 32, width: "100%", maxWidth: 480,
        boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#0f172a" }}>Edit task</h3>
          <button onClick={onClose} style={{
            border: "none", background: "transparent", borderRadius: 8,
            width: 36, height: 36, cursor: "pointer", fontSize: 18, color: "#94a3b8",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
            padding: 0,
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f1f5f9"; e.currentTarget.style.color = "#64748b"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; }}
          >✕</button>
        </div>
        <input
          value={title} onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          style={{
            width: "100%", border: "1.5px solid #e5e8f0", borderRadius: 10, padding: "11px 14px",
            fontSize: 14, marginBottom: 16, boxSizing: "border-box", outline: "none",
            fontFamily: "inherit", color: "#0f172a", background: "#fafbfc",
            transition: "all 0.2s",
          }}
          onKeyDown={(e) => { if (e.key === "Enter") handleSave(); if (e.key === "Escape") onClose(); }}
          autoFocus
        />
        <textarea
          value={desc} onChange={(e) => setDesc(e.target.value)}
          placeholder="Description (optional)"
          rows={4}
          style={{
            width: "100%", border: "1.5px solid #e5e8f0", borderRadius: 10, padding: "11px 14px",
            fontSize: 14, resize: "vertical", boxSizing: "border-box", outline: "none",
            fontFamily: "inherit", color: "#0f172a", marginBottom: 24, background: "#fafbfc",
            transition: "all 0.2s",
          }}
        />
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{
            padding: "10px 20px", border: "1.5px solid #e5e8f0", borderRadius: 10,
            background: "#fff", color: "#64748b", cursor: "pointer", fontSize: 14,
            fontWeight: 500, fontFamily: "inherit", transition: "all 0.2s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f8f9fb"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; }}
          >Cancel</button>
          <button onClick={handleSave} style={{
            padding: "10px 24px", border: "none", borderRadius: 10,
            background: "#3b82f6", color: "#fff", cursor: "pointer", fontSize: 14,
            fontWeight: 600, fontFamily: "inherit", opacity: title.trim() ? 1 : 0.5,
            transition: "all 0.2s", boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#2563eb"; e.currentTarget.style.boxShadow = "0 6px 16px rgba(59,130,246,0.4)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#3b82f6"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(59,130,246,0.3)"; }}
          >Save changes</button>
        </div>
      </div>
    </div>
  );
}
