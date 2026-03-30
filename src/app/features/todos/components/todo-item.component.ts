import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { Todo, TodoPriority } from '../../../core/models/todo.model';

@Component({
  selector: 'app-todo-item',
  imports: [MatButtonModule, MatCardModule, MatCheckboxModule, MatChipsModule, MatIconModule],
  template: `
    <mat-card class="todo-card" [class.todo-done]="todo().completed" (click)="open.emit(todo())">
      <mat-card-content>
        <div class="todo-row">
          <mat-checkbox
            [checked]="todo().completed"
            (click)="$event.stopPropagation()"
            (change)="toggle.emit({ todo: todo(), completed: $event.checked })"
          ></mat-checkbox>

          <div class="todo-content">
            <div class="title-row">
              <h2>{{ todo().title }}</h2>
              <mat-chip [class]="'status status-' + todo().priority">
                {{ statusLabel(todo().priority) }}
              </mat-chip>
            </div>
            <p>{{ todo().description }}</p>
            <span class="date">
              <mat-icon>event</mat-icon>
              {{ formatBuddhistDate(todo().dueDate) }}
            </span>
          </div>

          <div class="actions">
            <button
              mat-icon-button
              type="button"
              aria-label="edit"
              (click)="$event.stopPropagation(); edit.emit(todo())"
            >
              <mat-icon>edit</mat-icon>
            </button>
            <button
              mat-icon-button
              type="button"
              aria-label="delete"
              (click)="$event.stopPropagation(); remove.emit(todo().id)"
            >
              <mat-icon>delete</mat-icon>
            </button>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: `
    .todo-card {
      border-radius: 16px;
      border: 1px solid #181f2a;
      background: #07090e;
      box-shadow: none;
      cursor: pointer;
      transition: border-color 0.2s ease;
    }

    .todo-card:hover {
      border-color: #263247;
    }

    .todo-row {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 0.75rem;
      align-items: start;
    }

    .todo-content {
      min-width: 0;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.35rem;
    }

    h2 {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 600;
    }

    .todo-content p {
      margin: 0 0 0.5rem;
      color: #a2adbd;
    }

    .date {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      color: #93a1b2;
      font-size: 0.85rem;
    }

    .date .mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .status {
      color: #e5e7eb;
    }

    .status-high {
      background: rgba(239, 68, 68, 0.2);
    }

    .status-medium {
      background: rgba(245, 158, 11, 0.22);
    }

    .status-low {
      background: rgba(16, 185, 129, 0.2);
    }

    .todo-done {
      opacity: 0.65;
    }

    .todo-done h2,
    .todo-done p {
      text-decoration: line-through;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: 0.2rem;
    }
  `
})
export class TodoItemComponent {
  readonly todo = input.required<Todo>();
  readonly toggle = output<{ todo: Todo; completed: boolean }>();
  readonly remove = output<number>();
  readonly edit = output<Todo>();
  readonly open = output<Todo>();

  statusLabel(priority: TodoPriority): string {
    if (priority === 'high') {
      return 'สูง';
    }
    if (priority === 'medium') {
      return 'ปานกลาง';
    }
    return 'ต่ำ';
  }

  formatBuddhistDate(isoDate: string): string {
    const date = new Date(isoDate);
    const buddhistYear = date.getFullYear() + 543;
    const dayMonth = new Intl.DateTimeFormat('th-TH', {
      day: 'numeric',
      month: 'short'
    }).format(date);
    return `${dayMonth} ${buddhistYear}`;
  }
}
