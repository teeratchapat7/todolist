import { Routes } from '@angular/router';
import { TodoDetailPageComponent } from './features/todos/pages/todo-detail.page';
import { TodoListPageComponent } from './features/todos/pages/todo-list.page';

export const routes: Routes = [
  {
    path: '',
    component: TodoListPageComponent
  },
  {
    path: 'todos/:id',
    component: TodoDetailPageComponent
  }
];
