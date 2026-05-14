import { Column } from "./types";

export const STATUS = { todo: "todo", inprogress: "inprogress", done: "done" };
export const STATUS_ORDER = ["todo", "inprogress", "done"];

export const COLUMNS: Column[] = [
  {
    key: "todo",
    label: "To Do",
    accent: "#3b82f6",
    accentLight: "#dbeafe",
    icon: "○",
    next: "inprogress",
    nextLabel: "Start →",
    prev: null,
  },
  {
    key: "inprogress",
    label: "In Progress",
    accent: "#f59e0b",
    accentLight: "#fef3c7",
    icon: "◑",
    next: "done",
    nextLabel: "Done ✓",
    prev: "todo",
    prevLabel: "← Back",
  },
  {
    key: "done",
    label: "Done",
    accent: "#10b981",
    accentLight: "#d1fae5",
    icon: "●",
    next: null,
    prev: "inprogress",
    prevLabel: "← Reopen",
  },
];
