import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      class="badge"
      [class]="'badge-' + variant"
      [class.badge-dot]="dot"
    >
      <span *ngIf="dot" class="badge-dot-icon"></span>
      <ng-content></ng-content>
    </span>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .badge-primary {
      background: var(--primary-100);
      color: var(--primary-700);
    }

    .badge-success {
      background: #d1fae5;
      color: #065f46;
    }

    .badge-error {
      background: #fee2e2;
      color: #991b1b;
    }

    .badge-warning {
      background: #fef3c7;
      color: #92400e;
    }

    .badge-info {
      background: #dbeafe;
      color: #1e40af;
    }

    .badge-gray {
      background: var(--gray-200);
      color: var(--gray-700);
    }

    .badge-dot {
      padding-left: 4px;
    }

    .badge-dot-icon {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }
  `]
})
export class BadgeComponent {
  @Input() variant: 'primary' | 'success' | 'error' | 'warning' | 'info' | 'gray' = 'gray';
  @Input() dot = false;
}

