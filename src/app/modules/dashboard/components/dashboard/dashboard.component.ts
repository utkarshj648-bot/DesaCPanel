import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { AvatarComponent } from '../../../../shared/components/avatar/avatar.component';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MainLayoutComponent, BadgeComponent, AvatarComponent],
  template: `
    <app-main-layout>
      <div class="dashboard-container">
        <div class="dashboard-header">
          <div>
            <h1>Welcome back, {{ userName() }}!</h1>
            <p class="subtitle">Here's what's happening with your conversations today.</p>
          </div>
          <div class="header-actions">
            <button class="btn btn-outline">Export Report</button>
            <button class="btn btn-primary">+ New Conversation</button>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card" *ngFor="let stat of stats()">
            <div class="stat-icon-wrapper">
              <div class="stat-icon">{{ stat.icon }}</div>
            </div>
            <div class="stat-content">
              <div class="stat-label">{{ stat.label }}</div>
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-change" [class.positive]="stat.change > 0" [class.negative]="stat.change < 0">
                <span class="change-icon">{{ stat.change > 0 ? '↑' : '↓' }}</span>
                <span>{{ Math.abs(stat.change) }}% from last week</span>
              </div>
            </div>
          </div>
        </div>

        <div class="dashboard-grid">
          <div class="dashboard-card">
            <div class="card-header">
              <h3>Recent Conversations</h3>
              <a routerLink="/inbox" class="view-all">View All →</a>
            </div>
            <div class="conversation-list">
              <div *ngFor="let conv of recentConversations()" class="conversation-item" [routerLink]="['/inbox']">
                <app-avatar
                  [name]="conv.contactName"
                  [avatarUrl]="conv.contactAvatar"
                  size="md"
                  [showStatus]="true"
                  [isOnline]="conv.isOnline ?? false"
                ></app-avatar>
                <div class="conv-details">
                  <div class="conv-name-row">
                    <span class="conv-name">{{ conv.contactName }}</span>
                    <span class="conv-time">{{ formatTime(conv.lastMessageTime) }}</span>
                  </div>
                  <div class="conv-message">{{ conv.lastMessage }}</div>
                </div>
                <div class="conv-meta">
                  <app-badge *ngIf="conv.unreadCount > 0" variant="primary">
                    {{ conv.unreadCount }}
                  </app-badge>
                </div>
              </div>
              <div *ngIf="recentConversations().length === 0" class="empty-state">
                <div class="empty-icon">💬</div>
                <p>No recent conversations</p>
              </div>
            </div>
          </div>

          <div class="dashboard-card">
            <div class="card-header">
              <h3>Quick Actions</h3>
            </div>
            <div class="quick-actions">
              <a routerLink="/templates" class="action-item">
                <div class="action-icon-wrapper">
                  <span class="action-icon">📝</span>
                </div>
                <span class="action-label">Create Template</span>
                <span class="action-arrow">→</span>
              </a>
              <a routerLink="/broadcasts" class="action-item">
                <div class="action-icon-wrapper">
                  <span class="action-icon">📢</span>
                </div>
                <span class="action-label">Send Broadcast</span>
                <span class="action-arrow">→</span>
              </a>
              <a routerLink="/contacts" class="action-item">
                <div class="action-icon-wrapper">
                  <span class="action-icon">👥</span>
                </div>
                <span class="action-label">Add Contact</span>
                <span class="action-arrow">→</span>
              </a>
              <a routerLink="/automations" class="action-item">
                <div class="action-icon-wrapper">
                  <span class="action-icon">⚙️</span>
                </div>
                <span class="action-label">Create Automation</span>
                <span class="action-arrow">→</span>
              </a>
            </div>
          </div>
        </div>

        <div class="activity-section">
          <div class="dashboard-card">
            <div class="card-header">
              <h3>Today's Activity</h3>
              <select class="filter-select">
                <option>Today</option>
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>
            <div class="activity-list">
              <div *ngFor="let activity of activities()" class="activity-item">
                <div class="activity-icon">{{ activity.icon }}</div>
                <div class="activity-content">
                  <div class="activity-title">{{ activity.title }}</div>
                  <div class="activity-time">{{ formatTime(activity.time) }}</div>
                </div>
                <app-badge [variant]="activity.type === 'success' ? 'success' : activity.type === 'warning' ? 'warning' : 'primary'">
                  {{ activity.status }}
                </app-badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </app-main-layout>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .dashboard-container {
      max-width: 1400px;
      margin: 0 auto;
      width: 100%;
      padding: 24px;
      background: #FFF9F5;
      min-height: calc(100vh - 160px);
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
      gap: 24px;
    }

    .dashboard-header h1 {
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 8px 0;
      color: #3A1F0F;
      letter-spacing: -0.5px;
    }

    .subtitle {
      color: #845236;
      font-size: 16px;
      margin: 0;
      font-weight: 400;
    }

    .header-actions {
      display: flex;
      gap: 12px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      display: flex;
      align-items: flex-start;
      gap: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      border: 1px solid rgba(58, 31, 15, 0.08);
    }

    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    }

    .stat-icon-wrapper {
      flex-shrink: 0;
    }

    .stat-icon {
      font-size: 36px;
      width: 64px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      border-radius: 16px;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.25);
    }

    .stat-content {
      flex: 1;
      min-width: 0;
    }

    .stat-label {
      font-size: 14px;
      color: #845236;
      margin-bottom: 8px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      font-size: 32px;
      font-weight: 700;
      color: #3A1F0F;
      margin-bottom: 8px;
      line-height: 1.2;
    }

    .stat-change {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 500;
    }

    .stat-change.positive {
      color: #10B981;
    }

    .stat-change.negative {
      color: #EF4444;
    }

    .change-icon {
      font-size: 16px;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
      gap: 24px;
      margin-bottom: 24px;
    }

    .dashboard-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(58, 31, 15, 0.08);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .card-header h3 {
      font-size: 20px;
      font-weight: 600;
      margin: 0;
      color: #3A1F0F;
    }

    .view-all {
      color: #FF6B35;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      transition: all 200ms ease;
    }

    .view-all:hover {
      color: #FF8C42;
      transform: translateX(2px);
    }

    .conversation-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .conversation-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: 12px;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
      text-decoration: none;
      color: inherit;
    }

    .conversation-item:hover {
      background: rgba(255, 107, 53, 0.08);
      transform: translateX(4px);
    }

    .conv-details {
      flex: 1;
      min-width: 0;
    }

    .conv-name-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
    }

    .conv-name {
      font-weight: 600;
      color: #3A1F0F;
      font-size: 15px;
    }

    .conv-time {
      font-size: 12px;
      color: #845236;
      font-weight: 500;
    }

    .conv-message {
      font-size: 14px;
      color: #845236;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .conv-meta {
      display: flex;
      align-items: center;
    }

    .quick-actions {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    .action-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border: 2px solid rgba(58, 31, 15, 0.1);
      border-radius: 12px;
      text-decoration: none;
      color: #3A1F0F;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      background: #FFFFFF;
    }

    .action-item:hover {
      border-color: #FF6B35;
      background: rgba(255, 107, 53, 0.05);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.15);
    }

    .action-icon-wrapper {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      border-radius: 10px;
    }

    .action-icon {
      font-size: 20px;
    }

    .action-label {
      flex: 1;
      font-weight: 500;
      font-size: 14px;
    }

    .action-arrow {
      color: #845236;
      font-size: 18px;
      transition: transform 200ms ease;
    }

    .action-item:hover .action-arrow {
      transform: translateX(4px);
    }

    .activity-section {
      margin-top: 24px;
    }

    .filter-select {
      padding: 8px 12px;
      border: 1px solid rgba(58, 31, 15, 0.15);
      border-radius: 8px;
      background: #FFFFFF;
      color: #3A1F0F;
      font-size: 14px;
      cursor: pointer;
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: 12px;
      background: rgba(58, 31, 15, 0.02);
      transition: all 200ms ease;
    }

    .activity-item:hover {
      background: rgba(58, 31, 15, 0.05);
    }

    .activity-icon {
      font-size: 24px;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 107, 53, 0.1);
      border-radius: 10px;
    }

    .activity-content {
      flex: 1;
      min-width: 0;
    }

    .activity-title {
      font-weight: 500;
      color: #3A1F0F;
      margin-bottom: 4px;
      font-size: 14px;
    }

    .activity-time {
      font-size: 12px;
      color: #845236;
    }

    .empty-state {
      padding: 40px 20px;
      text-align: center;
      color: #845236;
    }

    .empty-icon {
      font-size: 48px;
      margin-bottom: 12px;
      opacity: 0.6;
    }

    .empty-state p {
      font-size: 14px;
      margin: 0;
    }

    .btn {
      padding: 10px 20px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      border: none;
      font-family: inherit;
    }

    .btn-primary {
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      color: #FFFFFF;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
    }

    .btn-primary:hover {
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.4);
      transform: translateY(-1px);
    }

    .btn-outline {
      background: #FFFFFF;
      color: #FF6B35;
      border: 2px solid #FF6B35;
    }

    .btn-outline:hover {
      background: rgba(255, 107, 53, 0.05);
    }
  `]
})
export class DashboardComponent {
  Math = Math;
  
  constructor(private authService: AuthService) {}

  userName = computed(() => {
    const user = this.authService.currentUser();
    return user?.name || 'User';
  });

  stats = signal([
    { icon: '💬', label: 'Total Conversations', value: '1,234', change: 12 },
    { icon: '📨', label: 'Messages Today', value: '456', change: 8 },
    { icon: '⏱️', label: 'Avg Response Time', value: '2.5m', change: -5 },
    { icon: '✅', label: 'Resolved Today', value: '89', change: 15 }
  ]);

  recentConversations = signal([
    {
      contactName: 'Sarah Johnson',
      contactAvatar: undefined,
      lastMessage: 'Thank you for your help!',
      lastMessageTime: new Date(Date.now() - 5 * 60000),
      unreadCount: 2,
      isOnline: true
    },
    {
      contactName: 'Michael Chen',
      contactAvatar: undefined,
      lastMessage: 'When will my order arrive?',
      lastMessageTime: new Date(Date.now() - 15 * 60000),
      unreadCount: 0,
      isOnline: false
    },
    {
      contactName: 'Emily Davis',
      contactAvatar: undefined,
      lastMessage: 'I have a question about my subscription...',
      lastMessageTime: new Date(Date.now() - 30 * 60000),
      unreadCount: 1,
      isOnline: true
    },
    {
      contactName: 'David Wilson',
      contactAvatar: undefined,
      lastMessage: 'Can you help me with the refund process?',
      lastMessageTime: new Date(Date.now() - 45 * 60000),
      unreadCount: 0,
      isOnline: false
    }
  ]);

  activities = signal([
    { icon: '📨', title: 'New message from Sarah Johnson', time: new Date(Date.now() - 5 * 60000), type: 'success', status: 'New' },
    { icon: '✅', title: 'Conversation resolved by John Doe', time: new Date(Date.now() - 15 * 60000), type: 'success', status: 'Resolved' },
    { icon: '📢', title: 'Broadcast sent to 1,000 contacts', time: new Date(Date.now() - 30 * 60000), type: 'info', status: 'Sent' },
    { icon: '⚠️', title: 'Template rejected: Welcome Message', time: new Date(Date.now() - 60 * 60000), type: 'warning', status: 'Rejected' }
  ]);

  formatTime(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    return `${Math.floor(hours / 24)}d`;
  }
}
