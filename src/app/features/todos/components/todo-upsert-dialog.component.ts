import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { CreateTodoDto, Todo, TodoPriority } from '../../../core/models/todo.model';

interface TodoUpsertDialogData {
  mode: 'create' | 'edit';
  todo?: Todo;
}

interface TodoUpsertDialogResult {
  payload: CreateTodoDto;
}

@Component({
  selector: 'app-todo-upsert-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatChipsModule
  ],
  template: `
    <div class="dialog">
      <div class="dialog-header">
        <div>
          <h2 mat-dialog-title>
            {{ data.mode === 'create' ? 'เพิ่มรายการใหม่' : 'แก้ไขรายการ' }}
          </h2>
          <p>{{ data.mode === 'create' ? 'สร้างรายการสิ่งที่ต้องทำใหม่' : 'แก้ไขรายละเอียดของรายการนี้' }}</p>
        </div>
        <button mat-icon-button type="button" (click)="close()" aria-label="close">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()">
        <mat-form-field appearance="outline">
          <mat-label>ชื่อรายการ</mat-label>
          <input matInput formControlName="title" placeholder="เช่น ประชุมทีม..." />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>บันทึกเพิ่มเติม</mat-label>
          <textarea matInput rows="4" formControlName="description" placeholder="รายละเอียดเพิ่มเติม..."></textarea>
        </mat-form-field>

        <div class="priority-wrap">
          <span>ความสำคัญ</span>
          <div class="chips">
            @for (level of priorities; track level.value) {
              <mat-chip
                class="priority-chip"
                [class.active]="form.controls.priority.value === level.value"
                (click)="setPriority(level.value)"
              >
                {{ level.label }}
              </mat-chip>
            }
          </div>
        </div>

        <div class="actions">
          <button mat-stroked-button type="button" (click)="close()">
            <mat-icon>close</mat-icon>
            ยกเลิก
          </button>
          <button mat-flat-button color="primary" type="submit">
            <mat-icon>check</mat-icon>
            บันทึก
          </button>
        </div>
      </form>
    </div>
  `,
  styles: `
    .dialog {
      width: min(92vw, 520px);
      color: #f3f4f6;
    }
    .dialog-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }
    h2 {
      margin: 0;
      font-size: 1.7rem;
      padding: 0;
    }
    p {
      margin: 0.4rem 0 0;
      color: #9aa5b7;
    }
    mat-form-field {
      width: 100%;
      margin-bottom: 0.5rem;
    }
    .priority-wrap {
      margin: 0.25rem 0 1.5rem;
    }
    .priority-wrap > span {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
    }
    .chips {
      display: flex;
      gap: 0.5rem;
    }
    .priority-chip {
      cursor: pointer;
      border: 1px solid #263247;
      color: #d1d5db;
      background: transparent;
    }
    .priority-chip.active {
      background: #10b981;
      color: #04120d;
      border-color: #10b981;
      font-weight: 600;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.65rem;
    }
  `
})
export class TodoUpsertDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef =
    inject<MatDialogRef<TodoUpsertDialogComponent, TodoUpsertDialogResult>>(MatDialogRef);
  readonly data = inject<TodoUpsertDialogData>(MAT_DIALOG_DATA);

  readonly priorities: { value: TodoPriority; label: string }[] = [
    { value: 'low', label: 'ต่ำ' },
    { value: 'medium', label: 'ปานกลาง' },
    { value: 'high', label: 'สูง' }
  ];

  readonly form = this.fb.nonNullable.group({
    title: [this.data.todo?.title ?? '', [Validators.required, Validators.maxLength(120)]],
    description: [this.data.todo?.description ?? '', [Validators.required, Validators.maxLength(200)]],
    priority: [this.data.todo?.priority ?? 'medium' as TodoPriority, Validators.required]
  });

  setPriority(priority: TodoPriority): void {
    this.form.controls.priority.setValue(priority);
  }

  close(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.dialogRef.close({
      payload: {
        title: value.title.trim(),
        description: value.description.trim(),
        priority: value.priority,
        dueDate: this.data.todo?.dueDate ?? this.todayIso()
      }
    });
  }

  private todayIso(): string {
    const today = new Date();
    const month = `${today.getMonth() + 1}`.padStart(2, '0');
    const day = `${today.getDate()}`.padStart(2, '0');
    return `${today.getFullYear()}-${month}-${day}`;
  }
}
