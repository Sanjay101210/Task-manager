export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "inprogress" | "done";
  createdAt: number;
}

export interface BoardState {
  todo: Task[];
  inprogress: Task[];
  done: Task[];
}

export interface Column {
  key: "todo" | "inprogress" | "done";
  label: string;
  accent: string;
  accentLight: string;
  icon: string;
  next: string | null;
  nextLabel: string;
  prev: string | null;
  prevLabel?: string;
}

export interface Toast {
  id: string;
  msg: string;
  type: "success" | "danger";
}

export interface BoardAction {
  type: "LOAD" | "ADD_TASK" | "DELETE_TASK" | "MOVE_TASK" | "EDIT_TASK";
  payload?: any;
}
