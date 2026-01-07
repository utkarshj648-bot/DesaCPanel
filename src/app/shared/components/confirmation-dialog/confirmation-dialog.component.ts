import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalComponent } from '../modal/modal.component';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule, ModalComponent],
  template: `
    <app-modal
      [title]="title"
      [size]="size"
      [showClose]="true"
      [showFooter]="true"
      (closed)="onCancel()"
    >
      <p>{{ message }}</p>
      <div footer>
        <button class="btn btn-secondary" (click)="onCancel()">
          {{ cancelText }}
        </button>
        <button
          class="btn"
          [class.btn-primary]="variant === 'primary'"
          [class.btn-danger]="variant === 'danger'"
          (click)="onConfirm()"
        >
          {{ confirmText }}
        </button>
      </div>
    </app-modal>
  `,
  styles: [`
    .btn-danger {
      background: var(--error);
      color: white;
    }

    .btn-danger:hover {
      background: #dc2626;
    }
  `]
})
export class ConfirmationDialogComponent {
  @Input() title = 'Confirm Action';
  @Input() message = 'Are you sure you want to proceed?';
  @Input() confirmText = 'Confirm';
  @Input() cancelText = 'Cancel';
  @Input() variant: 'primary' | 'danger' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'sm';

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}

