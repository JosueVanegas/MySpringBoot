import { useState, useEffect, useCallback } from "react";

const DONE_KEY = "sbb:done:v1";
const NOTES_KEY = "sbb:notes:v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useProgress() {
  const [done, setDone] = useState<Record<number, boolean>>(() =>
    load(DONE_KEY, {})
  );
  const [notes, setNotes] = useState<Record<number, string>>(() =>
    load(NOTES_KEY, {})
  );

  useEffect(() => {
    localStorage.setItem(DONE_KEY, JSON.stringify(done));
  }, [done]);

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  const toggle = useCallback((day: number) => {
    setDone((prev) => ({ ...prev, [day]: !prev[day] }));
  }, []);

  const setNote = useCallback((day: number, value: string) => {
    setNotes((prev) => ({ ...prev, [day]: value }));
  }, []);

  const reset = useCallback(() => {
    if (confirm("¿Borrar todo el progreso y las notas?")) {
      setDone({});
      setNotes({});
    }
  }, []);

  const completedCount = Object.values(done).filter(Boolean).length;

  return { done, notes, toggle, setNote, reset, completedCount };
}
