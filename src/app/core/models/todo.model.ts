export type TodoPriority = 'high' | 'medium' | 'low';

export interface Todo {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  priority: TodoPriority;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoDto {
  title: string;
  description: string;
  dueDate: string;
  priority: TodoPriority;
}

export interface UpdateTodoDto {
  title?: string;
  description?: string;
  dueDate?: string;
  completed?: boolean;
  priority?: TodoPriority;
}
