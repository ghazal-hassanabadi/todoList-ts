import "./style.css";
import { getElement, render } from "./render";
import { load, save } from "./storage";
import { addTodo, removeTodo, toggleTodo } from "./todos";
import type { Filter, State, Todo } from "./types";

let state: State = { todos: load(), filter: "all" };

const form = getElement<HTMLFormElement>("#form");
const input = getElement<HTMLInputElement>("#text");
const error = getElement<HTMLParagraphElement>("#error");
const list = getElement<HTMLUListElement>("#list");
const filters = getElement<HTMLElement>("#filters");

function setTodos(todos: Todo[]): void {
  state = { ...state, todos };
  save(todos);
  render(state);
}

function isFilter(value: string | undefined): value is Filter {
  return value === "all" || value === "active" || value === "done";
}

function getItemId(target: Element): string | undefined {
  return target.closest("li")?.dataset.id;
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

// delegation: یک شنونده روی کل لیست
list.addEventListener("change", (event: Event): void => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const id = getItemId(event.target);
  if (id === undefined) return;
  setTodos(toggleTodo(state.todos, id));
  // بعد از رندر دوباره، فوکوس را برمی‌گردانیم
  list.querySelector<HTMLInputElement>(`li[data-id="${CSS.escape(id)}"] input`)?.focus();
});

list.addEventListener("click", (event: MouseEvent): void => {
  if (!(event.target instanceof Element)) return;
  if (!event.target.closest(".item__remove")) return;
  const id = getItemId(event.target);
  if (id !== undefined) setTodos(removeTodo(state.todos, id));
});

filters.addEventListener("click", (event: MouseEvent): void => {
  if (!(event.target instanceof HTMLButtonElement)) return;
  const filter = event.target.dataset.filter;
  if (!isFilter(filter)) return;
  state = { ...state, filter };
  render(state);
});

render(state);