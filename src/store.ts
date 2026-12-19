import { useSyncExternalStore } from "react";

export interface WrongItem {
  s: string; // subject id
  i: number; // question index
}

export interface State {
  done: Record<string, boolean>; // chapter key -> mastered
  wrong: WrongItem[];
  exam: string; // yyyy-mm-dd
  plan: Record<string, boolean>;
  best: Record<string, number>; // subject -> best percentage
}

const KEY = "grade8-term1-review-v1";

const empty: State = { done: {}, wrong: [], exam: "", plan: {}, best: {} };

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...empty, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return empty;
}

let state: State = load();
const listeners = new Set<() => void>();

export function update(fn: (s: State) => State) {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function useStore(): State {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => state,
  );
}

export const toggleDone = (key: string) =>
  update((s) => ({ ...s, done: { ...s.done, [key]: !s.done[key] } }));

export const addWrong = (item: WrongItem) =>
  update((s) =>
    s.wrong.some((w) => w.s === item.s && w.i === item.i) ? s : { ...s, wrong: [...s.wrong, item] },
  );

export const removeWrong = (item: WrongItem) =>
  update((s) => ({ ...s, wrong: s.wrong.filter((w) => !(w.s === item.s && w.i === item.i)) }));

export const setExam = (exam: string) => update((s) => ({ ...s, exam }));

export const togglePlan = (key: string) =>
  update((s) => ({ ...s, plan: { ...s.plan, [key]: !s.plan[key] } }));

export const saveBest = (subject: string, pct: number) =>
  update((s) => ({ ...s, best: { ...s.best, [subject]: Math.max(s.best[subject] ?? 0, pct) } }));

export const resetAll = () => update(() => ({ ...empty }));
