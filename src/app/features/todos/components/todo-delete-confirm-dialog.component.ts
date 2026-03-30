import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Todo } from '../../../core/models/todo.model';

interface TodoDeleteConfirmDialogData {
  todo: Todo;
}

@Component({
  selector: 'app-todo-delete-confirm-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="confirm-dialog">
      <div class="title-row">
        <mat-icon color="warn">warning</mat-icon>
        <h2 mat-dialog-title>ยืนยันการลบรายการ</h2>
      </div>

      <mat-dialog-content>
        <p>
          คุณต้องการลบรายการ
          <strong>"{{ data.todo.title }}"</strong>
          ใช่หรือไม่?
        </p>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-stroked-button type="button" (click)="close(false)">ยกเลิก</button>
        <button mat-flat-button color="warn" type="button" (click)="close(true)">
          <mat-icon>delete</mat-icon>
          ลบรายการ
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: `
    .confirm-dialog {
      width: min(92vw, 420px);
      color: #f3f4f6;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.4rem;
    }

    h2 {
      margin: 0;
      padding: 0;
      font-size: 1.25rem;
    }

    p {
      margin: 0.2rem 0 0;
      color: #cdd5e1;
      line-height: 1.45;
    }
  `
})
export class TodoDeleteConfirmDialogComponent {
  readonly data = inject<TodoDeleteConfirmDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<TodoDeleteConfirmDialogComponent, boolean>);

  close(result: boolean): void {
    this.dialogRef.close(result);
  }
}
