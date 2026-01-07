import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="avatar"
      [class]="'avatar-' + size"
      [style.background-color]="avatarUrl ? 'transparent' : getColor()"
      [style.background-image]="avatarUrl ? 'url(' + avatarUrl + ')' : 'none'"
    >
      <img *ngIf="avatarUrl" [src]="avatarUrl" [alt]="name" />
      <span *ngIf="!avatarUrl" class="avatar-initials">{{ initials() }}</span>
      <span
        *ngIf="showStatus"
        class="avatar-status"
        [class.status-online]="isOnline"
        [class.status-offline]="!isOnline"
      ></span>
    </div>
  `,
  styles: [`
    .avatar {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
      background-size: cover;
      background-position: center;
    }

    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .avatar-initials {
      color: white;
      font-weight: 600;
      text-transform: uppercase;
    }

    .avatar-xs {
      width: 24px;
      height: 24px;
      font-size: 10px;
    }

    .avatar-sm {
      width: 32px;
      height: 32px;
      font-size: 12px;
    }

    .avatar-md {
      width: 40px;
      height: 40px;
      font-size: 14px;
    }

    .avatar-lg {
      width: 56px;
      height: 56px;
      font-size: 18px;
    }

    .avatar-xl {
      width: 80px;
      height: 80px;
      font-size: 24px;
    }

    .avatar-status {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid white;
    }

    .status-online {
      background: var(--success);
    }

    .status-offline {
      background: var(--gray-400);
    }
  `]
})
export class AvatarComponent {
  @Input() name = '';
  @Input() avatarUrl?: string;
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() showStatus = false;
  @Input() isOnline = false;

  initials = computed(() => {
    if (!this.name) return '?';
    const parts = this.name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return this.name[0].toUpperCase();
  });

  getColor(): string {
    const colors = [
      '#ff8c00', '#8b6f47', '#ffa31a', '#e67e00',
      '#cc7000', '#b36200', '#995400'
    ];
    const hash = this.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  }
}

