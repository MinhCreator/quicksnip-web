interface Todo {
  readonly id: string;
  title: string;
  description?: string;
  completed?: boolean;
}

const todo: Todo = { id: "1", title: "Task" };
// todo.id = '2'; // Error
