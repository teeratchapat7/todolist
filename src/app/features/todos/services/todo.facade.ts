import { Injectable, computed, inject, signal } from '@angular/core';
import { take } from 'rxjs';
import { TODO_API } from '../../../core/tokens/api.tokens';
import { CreateTodoDto, Todo } from '../../../core/models/todo.model';

@Injectable()
export class TodoFacade {
  private readonly todoApi = inject(TODO_API);

  readonly todos = signal<Todo[]>([]);
  readonly loading = signal(false);
  readonly doneCount = computed(() => this.todos().filter((todo) => todo.completed).length);
  readonly progressPercent = computed(() => {
    const total = this.todos().length;
    return total ? (this.doneCount() / total) * 100 : 0;
  });

  loadTodos(): void {
    this.loading.set(true);
    this.todoApi
      .getTodos()
      .pipe(take(1))
      .subscribe({
        next: (todos) => {
          this.todos.set(todos);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }

  addTodo(payload: CreateTodoDto): void {
    this.todoApi
      .createTodo(payload)
      .pipe(take(1))
      .subscribe((todo) => this.todos.update((items) => [todo, ...items]));
  }

  editTodo(todo: Todo, payload: CreateTodoDto): void {
    this.todoApi
      .updateTodo(todo.id, payload)
      .pipe(take(1))
      .subscribe((updatedTodo) => {
        this.todos.update((items) =>
          items.map((item) => (item.id === updatedTodo.id ? updatedTodo : item))
        );
      });
  }

  toggleTodo(todo: Todo, completed: boolean): void {
    this.todoApi
      .updateTodo(todo.id, { completed })
      .pipe(take(1))
      .subscribe((updatedTodo) => {
        this.todos.update((items) =>
          items.map((item) => (item.id === updatedTodo.id ? updatedTodo : item))
        );
      });
  }

  deleteTodo(todoId: number): void {
    this.todoApi
      .deleteTodo(todoId)
      .pipe(take(1))
      .subscribe(() => {
        this.todos.update((items) => items.filter((item) => item.id !== todoId));
      });
  }
}
