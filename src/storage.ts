import type { Todo } from "./types";

const KEY = "todos-v1";

// داده‌ی ذخیره‌شده قابل اعتماد نیست، پس هر عضو را بررسی می‌کنیم
function isTodo(value: unknown): value is Todo {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "text" in value &&
    typeof value.text === "string" &&
    "done" in value &&
    typeof value.done === "boolean"
  );
}

export function load(): Todo[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(data) ? data.filter(isTodo) : [];
  } catch {
    return [];
  }
}

export function save(todos: Todo[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(todos));
  } catch (error: unknown) {
    console.error("ذخیره‌سازی ناموفق بود:", error);
  }
}