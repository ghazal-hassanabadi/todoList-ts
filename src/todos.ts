import type { State, Todo } from "./types";

// همه‌ی توابع خالص‌اند: آرایه‌ی اصلی تغییر نمی‌کند

export function addTodo(todos: Todo[], text: string): Todo[] {
  const clean = text.trim();
  if (clean === "") return todos;
  return [...todos, { id: crypto.randomUUID(), text: clean, done: false, createdAt: Date.now() }];
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done, inProgress: false } : t));
}

export function toggleProgress(todos: Todo[], id: string): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, inProgress: !t.inProgress } : t));
}

export function editTodo(todos: Todo[], id: string, text: string): Todo[] {
  const clean = text.trim().slice(0, 120);
  if (clean === "") return todos;
  return todos.map((t) => (t.id === id ? { ...t, text: clean } : t));
}

export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((t) => t.id !== id);
}

export function visibleTodos({ todos, filter }: State): Todo[] {
  if (filter === "active") return todos.filter((t) => !t.done && t.inProgress);
  if (filter === "done") return todos.filter((t) => t.done);
  return todos;
}

export function countInProgress(todos: Todo[]): number {
  return todos.filter((t) => !t.done && t.inProgress).length;
}

export function countDone(todos: Todo[]): number {
  return todos.filter((t) => t.done).length;
}