import { useState } from "react";
import { Task, Column, BoardAction } from "../types";
import { EditModal } from "./EditModal";
import { COLUMNS } from "../constants";

interface TaskCardProps {
  task: Task;
  col: Column;
  dispatch: (action: BoardAction) => void;
  toast: { add: (msg: string, type?: "success" | "danger") => void };
}

function iconBtn(bg: string, color: string) {
  return {
    width: 28, height: 28, borderRadius: 8, border: "1px solid #e5e8f0",
    background: bg, color: color, cursor: "pointer", fontSize: 13,
    display: "flex" as const, alignItems: "center" as const, justifyContent: "center" as const,
    fontWeight: 700, transition: "all 0.2s",
    padding: 0,
  };
}

function moveBtn(bg: string, color: string) {
  return {
    padding: "6px 12px", borderRadius: 8, border: `1.5px solid ${color}20`,
    background: bg, color: color, cursor: "pointer", fontSize: 12,
    fontWeight: 600, fontFamily: "inherit", transition: "all 0.2s",
  };
}

export function TaskCard({ task, col, dispatch, toast }: TaskCardProps) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => {
      dispatch({ type: "DELETE_TASK", payload: { id: task.id, status: task.status } });
      toast.add("Task deleted", "danger");
    }, 150);
  };

  const handleMove = (to: string) => {
    dispatch({ type: "MOVE_TASK", payload: { id: task.id, from: task.status, to } });
    const toCol = COLUMNS.find((c) => c.key === to);
    toast.add(`Moved to ${toCol?.label}`);
  };

  const handleEdit = (title: string, description: string) => {
    dispatch({ type: "EDIT_TASK", payload: { id: task.id, status: task.status, title, description } });
    setEditing(false);
    toast.add("Task updated");
  };

  const createdDate = new Date(task.createdAt);
  const isRecent = Date.now() - task.createdAt < 3600000;

  return (
    <>
      <div style={{
        background: "#fff",
        border: "1.5px solid #f1f5f9",
        borderRadius: 12,
        padding: "16px 18px",
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "default",
        opacity: deleting ? 0 : 1,
        transform: deleting ? "scale(0.95)" : "scale(1)",
        borderLeftWidth: "4px",
        borderLeftColor: col.accent,
        position: "relative" as const,
      }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.borderColor = "rgba(59,130,246,0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "none";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.borderColor = "#f1f5f9";
        }}
      >
        {isRecent && (
          <div style={{
            position: "absolute", top: 8, right: 8,
            background: "linear-gradient(135deg, #fbbf24, #f59e0b)", color: "#fff",
            fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99,
            letterSpacing: "0.05em", textTransform: "uppercase",
          }}>New</div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "#0f172a", lineHeight: 1.4, flex: 1, paddingRight: 8 }}>
            {task.title}
          </p>
          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            <button onClick={() => setEditing(true)} title="Edit" style={iconBtn("#f3f4f6", "#6b7280")}>✎</button>
            <button onClick={handleDelete} title="Delete" style={iconBtn("#fef2f2", "#9ca3af")}>✕</button>
          </div>
        </div>

        {task.description && (
          <p style={{ margin: "0 0 14px", fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>
            {task.description}
          </p>
        )}

        <div style={{
          fontSize: 11, color: "#94a3b8", marginBottom: 12,
          display: "flex", alignItems: "center", gap: 4,
        }}>
          📅 {createdDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {col.prev && (
            <button onClick={() => handleMove(col.prev!)} style={moveBtn("#f8fafc", "#64748b")}>
              ← {col.prevLabel?.split(' ')[1] || 'Back'}
            </button>
          )}
          {col.next && (
            <button onClick={() => handleMove(col.next!)} style={moveBtn(col.accentLight, col.accent)}>
              {col.nextLabel?.split(' ')[0] || 'Next'} →
            </button>
          )}
        </div>
      </div>

      {editing && (
        <EditModal task={task} onSave={handleEdit} onClose={() => setEditing(false)} />
      )}
    </>
  );
}
