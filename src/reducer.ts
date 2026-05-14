import { BoardState, BoardAction, Task } from "./types";

export const initialState: BoardState = { todo: [], inprogress: [], done: [] };

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "LOAD":
      return action.payload;

    case "ADD_TASK": {
      const task: Task = {
        id: crypto.randomUUID(),
        title: action.payload.title.trim(),
        description: action.payload.description.trim(),
        status: "todo",
        createdAt: Date.now(),
      };
      return { ...state, todo: [task, ...state.todo] };
    }

    case "DELETE_TASK": {
      const { id, status } = action.payload;
      return { ...state, [status]: state[status].filter((t) => t.id !== id) };
    }

    case "MOVE_TASK": {
      const { id, from, to } = action.payload;
      const task = state[from].find((t) => t.id === id);
      if (!task) return state;
      return {
        ...state,
        [from]: state[from].filter((t) => t.id !== id),
        [to]: [{ ...task, status: to as any }, ...state[to]],
      };
    }

    case "EDIT_TASK": {
      const { id, status, title, description } = action.payload;
      return {
        ...state,
        [status]: state[status].map((t) =>
          t.id === id ? { ...t, title: title.trim(), description: description.trim() } : t
        ),
      };
    }

    default:
      return state;
  }
}
