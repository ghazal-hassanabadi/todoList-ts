import type { State, Todo } from "./types";

// همه‌ی توابع خالص‌اند: آرایه‌ی اصلی تغییر نمی‌کند

export function addTodo(todos: Todo[], text: string): Todo[] {
  const clean = text.trim();
  if (clean === "") return todos;
  return [...todos, { id: crypto.randomUUID(), text: clean, done: false }];
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((t) => t.id !== id);
}

export function visibleTodos({ todos, filter }: State): Todo[] {
  if (filter === "active") return todos.filter((t) => !t.done);
  if (filter === "done") return todos.filter((t) => t.done);
  return todos;
}

export function countActive(todos: Todo[]): number {
  return todos.filter((t) => !t.done).length;
}