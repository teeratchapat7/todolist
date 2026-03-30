import { Observable } from 'rxjs';
import { CreateTodoDto, Todo, UpdateTodoDto } from '../models/todo.model';

export abstract class TodoApiPort {
  abstract getTodos(): Observable<Todo[]>;
  abstract createTodo(payload: CreateTodoDto): Observable<Todo>;
  abstract updateTodo(todoId: number, payload: UpdateTodoDto): Observable<Todo>;
  abstract deleteTodo(todoId: number): Observable<void>;
}
