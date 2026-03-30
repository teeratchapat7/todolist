import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { TodoApiPort } from './todo-api.port';
import { CreateTodoDto, Todo, UpdateTodoDto } from '../models/todo.model';

@Injectable()
export class HttpTodoApiService implements TodoApiPort {
  getTodos(): Observable<Todo[]> {
    return throwError(() => new Error('HttpTodoApiService is not configured yet.'));
  }

  createTodo(_payload: CreateTodoDto): Observable<Todo> {
    return throwError(() => new Error('HttpTodoApiService is not configured yet.'));
  }

  updateTodo(_todoId: number, _payload: UpdateTodoDto): Observable<Todo> {
    return throwError(() => new Error('HttpTodoApiService is not configured yet.'));
  }

  deleteTodo(_todoId: number): Observable<void> {
    return throwError(() => new Error('HttpTodoApiService is not configured yet.'));
  }
}
