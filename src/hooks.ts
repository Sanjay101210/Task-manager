import { useReducer, useEffect, useRef, useState, useCallback } from "react";
import { BoardState, Toast as ToastType, BoardAction } from "./types";

export function useLocalStorage(
  key: string,
  reducer: (state: BoardState, action: BoardAction) => BoardState,
  initialState: BoardState
): [BoardState, (action: BoardAction) => void] {
  const [state, dispatch] = useReducer(reducer, initialState);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    try {
      const saved = localStorage.getItem(key);
      if (saved) dispatch({ type: "LOAD", payload: JSON.parse(saved) });
    } catch {}
  }, [key]);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, dispatch];
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastType[]>([]);
  const add = useCallback((msg: string, type: "success" | "danger" = "success") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  return { toasts, add };
}
