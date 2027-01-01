import { countActive, visibleTodos } from "./todos";
import type { Filter, State, Todo } from "./types";

const emptyMessages: Record<Filter, string> = {
  all: "هنوز کاری ننوشته‌ای. اولین کار را بالا اضافه کن.",
  active: "کاری باقی نمانده است.",
  done: "هنوز کاری را تمام نکرده‌ای.",
};

export function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`${selector} پیدا نشد`);
  return element;
}

const list = getElement<HTMLUListElement>("#list");
const counter = getElement<HTMLParagraphElement>("#counter");
const empty = getElement<HTMLParagraphElement>("#empty");
const filters = getElement<HTMLElement>("#filters");

function createItem(todo: Todo): HTMLLIElement {
  const li = document.createElement("li");
  li.className = todo.done ? "item item--done" : "item";
  li.dataset.id = todo.id;

  const label = document.createElement("label");
  label.className = "item__label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.done;

  const text = document.createElement("span");
  text.textContent = todo.text; // امن در برابر XSS

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "item__remove";
  remove.textContent = "حذف";
  remove.setAttribute("aria-label", `حذف ${todo.text}`);

  label.append(checkbox, text);
  li.append(label, remove);
  return li;
}

export function render(state: State): void {
  const visible = visibleTodos(state);
  list.replaceChildren(...visible.map(createItem));

  const active = countActive(state.todos);
  counter.textContent = `${active.toLocaleString("fa-IR")} کار باقی‌مانده`;

  empty.hidden = visible.length > 0;
  empty.textContent = emptyMessages[state.filter];

  for (const button of filters.querySelectorAll<HTMLButtonElement>("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === state.filter));
  }
}