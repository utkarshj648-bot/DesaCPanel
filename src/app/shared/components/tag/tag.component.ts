import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tag',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      class="tag"
      [class.removable]="removable"
      [style.background-color]="color || 'var(--gray-200)'"
      [style.color]="textColor || 'var(--gray-700)'"
    >
      <span class="tag-text">{{ label }}</span>
      <button
        *ngIf="removable"
        type="button"
        class="tag-remove"
        (click)="onRemove()"
        aria-label="Remove tag"
      >
        ×
      </button>
    </span>
  `,
  styles: [`
    .tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
    }

    .tag.removable {
      padding-right: 6px;
    }

    .tag-text {
      line-height: 1;
    }

    .tag-remove {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 18px;
      line-height: 1;
      padding: 0;
      margin-left: 4px;
      opacity: 0.7;
      transition: opacity 0.2s;
    }

    .tag-remove:hover {
      opacity: 1;
    }
  `]
})
export class TagComponent {
  @Input() label = '';
  @Input() color?: string;
  @Input() textColor?: string;
  @Input() removable = false;
  @Output() remove = new EventEmitter<void>();

  onRemove(): void {
    this.remove.emit();
  }
}

