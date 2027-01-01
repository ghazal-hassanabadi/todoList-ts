export type Filter = "all" | "active" | "done";

export interface Todo {
  id: string;
  text: string;
  done: boolean;
  inProgress?: boolean;
  createdAt?: number;
}

export interface State {
  todos: Todo[];
  filter: Filter;
}