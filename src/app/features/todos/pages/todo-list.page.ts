import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router } from '@angular/router';
import { CreateTodoDto, Todo } from '../../../core/models/todo.model';
import { TodoDeleteConfirmDialogComponent } from '../components/todo-delete-confirm-dialog.component';
import { TodoItemComponent } from '../components/todo-item.component';
import { TodoUpsertDialogComponent } from '../components/todo-upsert-dialog.component';
import { TodoFacade } from '../services/todo.facade';

@Component({
  selector: 'app-todo-list-page',
  imports: [MatButtonModule, MatDialogModule, MatIconModule, MatProgressBarModule, TodoItemComponent],
  providers: [TodoFacade],
  template: `
    <main class="todo-page">
      <section class="todo-shell">
        <header class="header">
          <div>
            <h1>รายการสิ่งที่ต้องทำ</h1>
            <p>เสร็จสิ้น {{ facade.doneCount() }} จาก {{ facade.todos().length }} รายการ</p>
          </div>
          <button mat-flat-button class="add-button" type="button" (click)="openCreateDialog()">
            <mat-icon>add</mat-icon>
            เพิ่มรายการ
          </button>
        </header>

        <mat-progress-bar mode="determinate" [value]="facade.progressPercent()"></mat-progress-bar>

        <section class="todo-list">
          @for (todo of facade.todos(); track todo.id) {
            <app-todo-item
              [todo]="todo"
              (toggle)="onToggle($event.todo, $event.completed)"
              (edit)="openEditDialog($event)"
              (remove)="onRemove($event)"
              (open)="openTodoDetail($event)"
            />
          }
        </section>
      </section>
    </main>
  `,
  styles: `
    .todo-page {
      min-height: 100dvh;
      padding: 2rem 1rem 3rem;
      background: #050608;
      color: #f3f4f6;
    }

    .todo-shell {
      max-width: 900px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    h1 {
      margin: 0;
      font-size: 2rem;
    }

    p {
      margin: 0.35rem 0 0;
      color: #a2adbd;
    }

    .add-button {
      border-radius: 12px;
    }

    mat-progress-bar {
      --mdc-linear-progress-active-indicator-color: #10b981;
      --mdc-linear-progress-track-color: #0d121a;
      border-radius: 999px;
      overflow: hidden;
      margin-bottom: 1.5rem;
    }

    .todo-list {
      display: grid;
      gap: 1rem;
    }
  `
})
export class TodoListPageComponent implements OnInit {
  readonly facade = inject(TodoFacade);
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.facade.loadTodos();
  }

  onCreate(payload: CreateTodoDto): void {
    this.facade.addTodo(payload);
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(TodoUpsertDialogComponent, {
      data: { mode: 'create' },
      autoFocus: false,
      panelClass: 'todo-dialog-panel'
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result?.payload) {
        this.onCreate(result.payload);
      }
    });
  }

  openEditDialog(todo: Todo): void {
    const dialogRef = this.dialog.open(TodoUpsertDialogComponent, {
      data: { mode: 'edit', todo },
      autoFocus: false,
      panelClass: 'todo-dialog-panel'
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result?.payload) {
        this.facade.editTodo(todo, result.payload);
      }
    });
  }

  onToggle(todo: Todo, completed: boolean): void {
    this.facade.toggleTodo(todo, completed);
  }

  onRemove(todoId: number): void {
    const todo = this.facade.todos().find((item) => item.id === todoId);
    if (!todo) {
      return;
    }

    const dialogRef = this.dialog.open(TodoDeleteConfirmDialogComponent, {
      data: { todo },
      autoFocus: false,
      panelClass: 'todo-dialog-panel'
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.facade.deleteTodo(todoId);
      }
    });
  }

  openTodoDetail(todo: Todo): void {
    this.router.navigate(['/todos', todo.id]);
  }

}
