import { countDone, countInProgress, visibleTodos } from "./todos.js";
import type { Filter, State, Todo } from "./types";

const emptyMessages: Record<Filter, string> = {
  all: "No tasks yet. Add your first one above.",
  active: "Nothing in progress.",
  done: "No completed tasks yet.",
};

export function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`${selector} not found`);
  return element;
}

const list = getElement<HTMLUListElement>("#list");
const counter = getElement<HTMLParagraphElement>("#counter");
const empty = getElement<HTMLParagraphElement>("#empty");
const filters = getElement<HTMLElement>("#filters");


 const template = getElement<HTMLTemplateElement>("#item-template");

function formatDate(time?: number): string {
  if (time === undefined) return "No date";
  const day = new Date(time).setHours(0, 0, 0, 0);
  const today = new Date().setHours(0, 0, 0, 0);
  const diff = Math.round((day - today) / 86_400_000);
  if (diff === 0) return "Today";
  if (diff === -1) return "Yesterday";
  return new Date(time).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function createItem(todo: Todo): HTMLLIElement {
  const source = template.content.querySelector("li");
  if (!source) throw new Error("item template is empty");
  const li = source.cloneNode(true) as HTMLLIElement;
  li.dataset.id = todo.id;
  li.classList.toggle("item--done", todo.done);

  const checkbox = li.querySelector<HTMLInputElement>(".item__check")!;
  checkbox.checked = todo.done;
  checkbox.setAttribute("aria-label", `Complete ${todo.text}`);

  li.querySelector(".item__text")!.textContent = todo.text;

  const date = formatDate(todo.createdAt);
  li.querySelector("time")!.textContent = date;
  li.querySelector(".item__date")!.classList.toggle("is-today", date === "Today" && !todo.done);

  const status = li.querySelector<HTMLButtonElement>(".item__status")!;
  status.dataset.status = todo.done ? "done" : todo.inProgress ? "progress" : "pending";
  status.textContent = todo.done ? "Completed" : todo.inProgress ? "In Progress" : "Pending";
  status.disabled = todo.done;

  li.querySelector(".item__edit")!.setAttribute("aria-label", `Edit ${todo.text}`);
  li.querySelector(".item__remove")!.setAttribute("aria-label", `Delete ${todo.text}`);
  return li;
}

export function render(state: State): void {
  const visible = visibleTodos(state);
  list.replaceChildren(...visible.map(createItem));

  const total = state.todos.length;
  const done = countDone(state.todos);
  counter.textContent = `${done} of ${total} ${total === 1 ? "task" : "tasks"} completed`;

  getElement("#count-all").textContent = String(total);
  getElement("#count-active").textContent = String(countInProgress(state.todos));
  getElement("#count-done").textContent = String(done);

  const progress = getElement<HTMLProgressElement>("#progress");
  progress.max = Math.max(total, 1);
  progress.value = done;

  empty.hidden = visible.length > 0;
  empty.textContent = emptyMessages[state.filter];

  for (const button of filters.querySelectorAll<HTMLButtonElement>("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === state.filter));
  }
}