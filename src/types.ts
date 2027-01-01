export type Filter = "all" | "active" | "done";

export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export interface State {
  todos: Todo[];
  filter: Filter;
}