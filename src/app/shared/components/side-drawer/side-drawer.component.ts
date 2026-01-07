import { Component, Input, Output, EventEmitter, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="isOpen()"
      class="drawer-overlay"
      (click)="onOverlayClick()"
    >
      <div
        class="drawer"
        [class]="'drawer-' + position"
        [class.drawer-closing]="isClosing()"
        (click)="$event.stopPropagation()"
      >
        <div class="drawer-header" *ngIf="title || showClose">
          <h3 *ngIf="title" class="drawer-title">{{ title }}</h3>
          <button
            *ngIf="showClose"
            type="button"
            class="drawer-close"
            (click)="close()"
          >
            ×
          </button>
        </div>
        <div class="drawer-body">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .drawer-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1000;
      animation: fadeIn 0.2s;
    }

    .drawer {
      position: fixed;
      background: white;
      box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
      height: 100%;
      display: flex;
      flex-direction: column;
      animation: slideIn 0.3s ease-out;
    }

    .drawer-right {
      top: 0;
      right: 0;
      width: 400px;
      max-width: 90vw;
    }

    .drawer-left {
      top: 0;
      left: 0;
      width: 400px;
      max-width: 90vw;
    }

    .drawer-closing {
      animation: slideOut 0.3s ease-out;
    }

    .drawer-header {
      padding: 20px 24px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .drawer-title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
    }

    .drawer-close {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      padding: 0;
      width: 32px;
      height: 32px;
    }

    .drawer-body {
      flex: 1;
      overflow-y: auto;
      padding: 24px;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
      }
      to {
        transform: translateX(0);
      }
    }

    @keyframes slideOut {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(100%);
      }
    }
  `]
})
export class SideDrawerComponent {
  @Input() title?: string;
  @Input() position: 'left' | 'right' = 'right';
  @Input() showClose = true;
  @Input() closeOnOverlayClick = true;

  @Output() closed = new EventEmitter<void>();

  isOpen = signal(false);
  isClosing = signal(false);

  open(): void {
    this.isOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.isClosing.set(true);
    setTimeout(() => {
      this.isOpen.set(false);
      this.isClosing.set(false);
      document.body.style.overflow = '';
      this.closed.emit();
    }, 300);
  }

  onOverlayClick(): void {
    if (this.closeOnOverlayClick) {
      this.close();
    }
  }
}

