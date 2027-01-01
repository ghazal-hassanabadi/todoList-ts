import "./style.css";
import { getElement, render, renderTheme } from "./render";
import { load, loadTheme, save, saveTheme } from "./storage";
import { addTodo, editTodo, removeTodo, togglePending, toggleTodo } from "./todos";
import type { Filter, State, Todo } from "./types";

let state: State = { todos: load(), filter: "all", editingId: null };

const form = getElement<HTMLFormElement>("#form");
const input = getElement<HTMLInputElement>("#text");
const error = getElement<HTMLParagraphElement>("#error");
const list = getElement<HTMLUListElement>("#list");
const filters = getElement<HTMLElement>("#filters");

const themes = getElement<HTMLDivElement>("#themes");

function update(changes: Partial<State>): void {
  state = { ...state, ...changes };
  render(state);
}

function setTodos(todos: Todo[]): void {
  save(todos);
  update({ todos, editingId: null });
}

function isFilter(value: string | undefined): value is Filter {
  return value === "all" || value === "active" || value === "done";
}

function focusInItem(id: string, selector: string): void {
  list.querySelector<HTMLElement>(`li[data-id="${CSS.escape(id)}"] ${selector}`)?.focus();
}

function finishEdit(field: HTMLInputElement): void {
  const id = field.closest("li")?.dataset.id;
  if (id === undefined || id !== state.editingId) return;
  setTodos(editTodo(state.todos, id, field.value));
}

form.addEventListener("submit", (event: SubmitEvent): void => {
  event.preventDefault();
  if (input.value.trim() === "") {
    error.textContent = " Please enter a task.";
    return;
  }
  setTodos(addTodo(state.todos, input.value));
  error.textContent = "";
  input.value = "";
  input.focus();
});

list.addEventListener("change", (event: Event): void => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !target.matches(".check")) return;
  const id = target.closest("li")?.dataset.id;
  if (id === undefined) return;
  setTodos(toggleTodo(state.todos, id));
  focusInItem(id, ".check");
});

// delegation: یک شنونده برای همه‌ی دکمه‌های لیست
list.addEventListener("click", (event: MouseEvent): void => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest<HTMLButtonElement>("[data-action]");
  const id = button?.closest("li")?.dataset.id;
  if (!button || id === undefined) return;

  if (button.dataset.action === "delete") setTodos(removeTodo(state.todos, id));
  if (button.dataset.action === "status") setTodos(togglePending(state.todos, id));
  if (button.dataset.action === "edit") {
    if (state.editingId === id) {
      const field = button.closest("li")?.querySelector<HTMLInputElement>(".item__input");
      if (field) finishEdit(field);
      return;
    }
    update({ editingId: id });
    focusInItem(id, ".item__input");
  }
});

list.addEventListener("keydown", (event: KeyboardEvent): void => {
  if (!(event.target instanceof HTMLInputElement) || !event.target.matches(".item__input")) return;
  if (event.key === "Enter") finishEdit(event.target);
  if (event.key === "Escape") update({ editingId: null });
});

filters.addEventListener("click", (event: MouseEvent): void => {
  if (!(event.target instanceof Element)) return;
  const filter = event.target.closest("button")?.dataset.filter;
  if (isFilter(filter)) update({ filter, editingId: null });
});

themes.addEventListener("click", (event: MouseEvent): void => {
  if (!(event.target instanceof Element)) return;
  const value = event.target.closest("button")?.dataset.themeValue;
  if (value !== "light" && value !== "dark") return;
  saveTheme(value);
  renderTheme(value);
});

renderTheme(loadTheme());
render(state);