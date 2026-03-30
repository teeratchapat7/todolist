import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { TodoApiPort } from './todo-api.port';
import { CreateTodoDto, Todo, UpdateTodoDto } from '../models/todo.model';

@Injectable()
export class MockTodoApiService implements TodoApiPort {
  private nextId = 4;
  private readonly networkDelayMs = 220;
  private todos: Todo[] = [
    {
      id: 1,
      title: 'ออกแบบหน้า Landing Page',
      description: 'ต้องออกแบบให้ง่ายงาน ใช้ได้ทั้งมือถือ และรองรับการใช้งานบน mobile',
      dueDate: '2026-09-30',
      completed: false,
      priority: 'high',
      createdAt: '2026-03-30T00:00:00.000Z',
      updatedAt: '2026-03-30T00:00:00.000Z'
    },
    {
      id: 2,
      title: 'พัฒนา API สำหรับระบบ Login',
      description: 'ใช้ JWT สำหรับ authentication และต้องมี refresh token',
      dueDate: '2026-09-29',
      completed: true,
      priority: 'medium',
      createdAt: '2026-03-29T00:00:00.000Z',
      updatedAt: '2026-03-29T00:00:00.000Z'
    },
    {
      id: 3,
      title: 'ทดสอบระบบการแจ้งเตือน',
      description: 'ทดสอบการส่ง push notification และ email notification',
      dueDate: '2026-09-28',
      completed: false,
      priority: 'low',
      createdAt: '2026-03-28T00:00:00.000Z',
      updatedAt: '2026-03-28T00:00:00.000Z'
    }
  ];

  getTodos(): Observable<Todo[]> {
    return of(this.clone(this.todos)).pipe(delay(this.networkDelayMs));
  }

  createTodo(payload: CreateTodoDto): Observable<Todo> {
    const nowIso = new Date().toISOString();
    const newTodo: Todo = {
      id: this.nextId++,
      title: payload.title,
      description: payload.description,
      dueDate: payload.dueDate,
      completed: false,
      priority: payload.priority,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    this.todos = [newTodo, ...this.todos];
    return of(this.clone(newTodo)).pipe(delay(this.networkDelayMs));
  }

  updateTodo(todoId: number, payload: UpdateTodoDto): Observable<Todo> {
    const index = this.todos.findIndex((todo) => todo.id === todoId);
    const current = this.todos[index];
    const updated: Todo = {
      ...current,
      ...payload,
      updatedAt: new Date().toISOString()
    };
    this.todos[index] = updated;
    return of(this.clone(updated)).pipe(delay(this.networkDelayMs));
  }

  deleteTodo(todoId: number): Observable<void> {
    this.todos = this.todos.filter((todo) => todo.id !== todoId);
    return of(void 0).pipe(delay(this.networkDelayMs));
  }

  private clone<T>(value: T): T {
    return JSON.parse(JSON.stringify(value)) as T;
  }
}
