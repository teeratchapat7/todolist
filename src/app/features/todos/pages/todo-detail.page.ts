import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { TODO_API } from '../../../core/tokens/api.tokens';
import { Todo, TodoPriority } from '../../../core/models/todo.model';

@Component({
  selector: 'app-todo-detail-page',
  imports: [RouterLink, MatButtonModule, MatCardModule, MatChipsModule, MatIconModule],
  template: `
    <main class="detail-page">
      <section class="detail-shell">
        <button mat-stroked-button routerLink="/" class="back-btn">
          <mat-icon>arrow_back</mat-icon>
          กลับหน้ารายการ
        </button>

        @if (todo()) {
          <mat-card class="detail-card">
            <mat-card-content>
              <div class="title-row">
                <h1>{{ todo()!.title }}</h1>
                <mat-chip [class]="'status status-' + todo()!.priority">
                  {{ statusLabel(todo()!.priority) }}
                </mat-chip>
              </div>

              <div class="meta">
                <span class="meta-item">
                  <mat-icon>event</mat-icon>
                  กำหนดส่ง {{ formatBuddhistDate(todo()!.dueDate) }}
                </span>
                <span class="meta-item">
                  <mat-icon>{{ todo()!.completed ? 'check_circle' : 'schedule' }}</mat-icon>
                  {{ todo()!.completed ? 'เสร็จสิ้นแล้ว' : 'กำลังดำเนินการ' }}
                </span>
              </div>

              <section class="desc">
                <h2>รายละเอียด</h2>
                <p>{{ todo()!.description }}</p>
              </section>
            </mat-card-content>
          </mat-card>
        } @else {
          <mat-card class="detail-card empty">
            <mat-card-content>
              <h2>ไม่พบรายการที่เลือก</h2>
              <p>อาจถูกลบไปแล้ว หรือ ID ไม่ถูกต้อง</p>
            </mat-card-content>
          </mat-card>
        }
      </section>
    </main>
  `,
  styles: `
    .detail-page {
      min-height: 100dvh;
      background: #050608;
      color: #f3f4f6;
      padding: 2rem 1rem 3rem;
    }

    .detail-shell {
      max-width: 900px;
      margin: 0 auto;
    }

    .back-btn {
      margin-bottom: 1rem;
      border-radius: 12px;
    }

    .detail-card {
      border-radius: 16px;
      border: 1px solid #1a2230;
      background: #07090e;
      box-shadow: none;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      margin-bottom: 0.75rem;
    }

    h1 {
      margin: 0;
      font-size: 2rem;
      font-weight: 700;
    }

    .meta {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1.2rem;
      color: #9fb0c4;
    }

    .meta-item {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .meta-item .mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .desc {
      border: 1px solid #1e293b;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.45);
      padding: 1rem;
    }

    h2 {
      margin: 0 0 0.45rem;
      font-size: 1.1rem;
    }

    p {
      margin: 0;
      line-height: 1.7;
      color: #d6deea;
      white-space: pre-wrap;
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

    .empty h2 {
      margin: 0 0 0.35rem;
    }
  `
})
export class TodoDetailPageComponent implements OnInit {
  private readonly api = inject(TODO_API);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly todo = signal<Todo | null>(null);
  readonly todoId = computed(() => Number(this.route.snapshot.paramMap.get('id')));

  ngOnInit(): void {
    const id = this.todoId();
    if (!Number.isFinite(id)) {
      this.router.navigateByUrl('/');
      return;
    }

    this.api
      .getTodos()
      .pipe(take(1))
      .subscribe((todos) => this.todo.set(todos.find((item) => item.id === id) ?? null));
  }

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
