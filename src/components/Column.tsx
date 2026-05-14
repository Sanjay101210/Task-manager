import { Task, Column as ColumnType, BoardAction } from "../types";
import { TaskCard } from "./TaskCard";
import { TaskForm } from "./TaskForm";

interface ColumnProps {
  col: ColumnType;
  tasks: Task[];
  dispatch: (action: BoardAction) => void;
  toast: { add: (msg: string, type?: "success" | "danger") => void };
  dark: boolean;
  textPrimary: string;
  textMuted: string;
  borderColor: string;
  cardBg: string;
}

export function Column({ 
  col, tasks, dispatch, toast, dark, 
  textPrimary, textMuted, borderColor, cardBg 
}: ColumnProps) {
  return (
    <div style={{
      background: dark ? "#141829" : "#f8f9fb",
      borderRadius: 14,
      padding: 20,
      display: "flex",
      flexDirection: "column",
      gap: 14,
      minHeight: 400,
      border: `1.5px solid ${borderColor}`,
    }}>
      {/* Column header */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingBottom: 16, borderBottom: `2px solid ${borderColor}`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            width: 12, height: 12, borderRadius: "50%",
            background: col.accent, display: "inline-block", flexShrink: 0,
            boxShadow: `0 0 12px ${col.accent}40`,
          }} />
          <div>
            <span style={{ fontWeight: 700, fontSize: 15, color: textPrimary, letterSpacing: "-0.01em", display: "block" }}>
              {col.label}
            </span>
            <span style={{ fontSize: 11, color: textMuted, fontWeight: 500, marginTop: 2, display: "block" }}>
              {tasks.length} task{tasks.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
        <span style={{
          background: col.accentLight, color: col.accent,
          borderRadius: 99, padding: "4px 12px", fontSize: 13, fontWeight: 700,
        }}>
          {tasks.length}
        </span>
      </div>

      {/* Add form (only on Todo column) */}
      {col.key === "todo" && <TaskForm dispatch={dispatch} toast={toast} />}

      {/* Tasks */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        {tasks.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "48px 20px",
            color: textMuted, fontSize: 13, fontStyle: "italic",
            border: `1.5px dashed ${borderColor}`, borderRadius: 12,
          }}>
            No tasks yet<br/><span style={{ fontSize: 11, marginTop: 6, display: "block" }}>Create one to get started</span>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} col={col} dispatch={dispatch} toast={toast} />
          ))
        )}
      </div>
    </div>
  );
}
