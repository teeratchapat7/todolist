import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CreateTodoDto } from '../../../core/models/todo.model';

@Component({
  selector: 'app-todo-form',
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  template: `
    <form class="todo-form" [formGroup]="todoForm" (ngSubmit)="submit()">
      <mat-form-field appearance="outline">
        <mat-label>ชื่องาน</mat-label>
        <input matInput formControlName="title" />
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>รายละเอียด</mat-label>
        <input matInput formControlName="description" />
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>กำหนดส่ง</mat-label>
        <input matInput type="date" formControlName="dueDate" />
      </mat-form-field>

      <button mat-raised-button color="primary" type="submit">บันทึกรายการ</button>
    </form>
  `,
  styles: `
    .todo-form {
      display: grid;
      grid-template-columns: 1.2fr 1.4fr 180px auto;
      gap: 0.75rem;
      align-items: start;
      margin-bottom: 1.5rem;
    }

    .todo-form mat-form-field {
      width: 100%;
    }

    @media (max-width: 800px) {
      .todo-form {
        grid-template-columns: 1fr;
      }
    }
  `
})
export class TodoFormComponent {
  private readonly fb = inject(FormBuilder);
  readonly create = output<CreateTodoDto>();

  readonly todoForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(120)]],
    description: ['', [Validators.required, Validators.maxLength(200)]],
    dueDate: [this.todayIso(), Validators.required]
  });

  submit(): void {
    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched();
      return;
    }

    const payload = this.todoForm.getRawValue();
    this.create.emit({
      title: payload.title.trim(),
      description: payload.description.trim(),
      dueDate: payload.dueDate,
      priority: 'medium'
    });

    this.todoForm.reset({
      title: '',
      description: '',
      dueDate: this.todayIso()
    });
  }

  private todayIso(): string {
    const today = new Date();
    const month = `${today.getMonth() + 1}`.padStart(2, '0');
    const day = `${today.getDate()}`.padStart(2, '0');
    return `${today.getFullYear()}-${month}-${day}`;
  }
}
