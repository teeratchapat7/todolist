import { InjectionToken } from '@angular/core';
import { TodoApiPort } from '../api/todo-api.port';

export const TODO_API = new InjectionToken<TodoApiPort>('TODO_API');
