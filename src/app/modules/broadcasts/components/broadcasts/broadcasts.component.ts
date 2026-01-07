import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { Broadcast } from '../../../../core/models/broadcast.model';

@Component({
  selector: 'app-broadcasts',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MainLayoutComponent,
    BadgeComponent
  ],
  template: `
    <app-main-layout>
      <div class="broadcasts-container">
        <div class="page-header">
          <div>
            <h1>Broadcasts</h1>
            <p>Send WhatsApp messages to multiple contacts at once</p>
          </div>
          <button class="btn btn-primary">+ Create Broadcast</button>
        </div>

        <div class="broadcasts-toolbar">
          <div class="toolbar-left">
            <div class="search-wrapper">
              <span class="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search broadcasts..."
                class="search-input"
                [(ngModel)]="searchTerm"
              />
            </div>
            <select class="filter-select" [(ngModel)]="selectedStatus">
              <option value="">All Status</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="sent">Sent</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div class="toolbar-right">
            <button class="btn btn-outline">Export</button>
          </div>
        </div>

        <div class="broadcasts-grid">
          <div
            *ngFor="let broadcast of filteredBroadcasts()"
            class="broadcast-card"
          >
            <div class="broadcast-header">
              <div class="broadcast-title-row">
                <h3>{{ broadcast.name }}</h3>
                <app-badge [variant]="getStatusVariant(broadcast.status)">
                  {{ broadcast.status }}
                </app-badge>
              </div>
              <div class="broadcast-meta">
                <span class="broadcast-template">{{ broadcast.templateName }}</span>
                <span class="broadcast-date">{{ formatDate(broadcast.createdAt) }}</span>
              </div>
            </div>
            <div class="broadcast-body">
              <div class="broadcast-stat">
                <div class="stat-label">Recipients</div>
                <div class="stat-value">{{ broadcast.audience.estimatedCount?.toLocaleString() || 0 }}</div>
              </div>
              <div class="broadcast-stat" *ngIf="broadcast.analytics">
                <div class="stat-label">Sent</div>
                <div class="stat-value">{{ broadcast.analytics.sent?.toLocaleString() || 0 }}</div>
              </div>
              <div class="broadcast-stat" *ngIf="broadcast.analytics">
                <div class="stat-label">Delivered</div>
                <div class="stat-value">{{ broadcast.analytics.delivered?.toLocaleString() || 0 }}</div>
              </div>
              <div class="broadcast-stat" *ngIf="broadcast.analytics">
                <div class="stat-label">Read</div>
                <div class="stat-value">{{ broadcast.analytics.read?.toLocaleString() || 0 }}</div>
              </div>
            </div>
            <div class="broadcast-footer">
              <div class="broadcast-schedule" *ngIf="broadcast.scheduledAt">
                <span class="schedule-label">Scheduled:</span>
                <span class="schedule-value">{{ formatDateTime(broadcast.scheduledAt) }}</span>
              </div>
              <div class="broadcast-actions">
                <button class="btn-icon" title="View Details">👁️</button>
                <button class="btn-icon" title="Edit">✏️</button>
                <button class="btn-icon" title="Duplicate">📋</button>
                <button class="btn-icon" title="Delete">🗑️</button>
              </div>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="filteredBroadcasts().length === 0">
          <div class="empty-icon">📢</div>
          <h3>No broadcasts found</h3>
          <p>Create your first broadcast to start sending messages to multiple contacts</p>
          <button class="btn btn-primary">+ Create Broadcast</button>
        </div>
      </div>
    </app-main-layout>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .broadcasts-container {
      max-width: 1400px;
      margin: 0 auto;
      width: 100%;
      padding: 24px;
      background: #FFF9F5;
      min-height: calc(100vh - 160px);
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      gap: 24px;
    }

    .page-header h1 {
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 4px 0;
      color: #3A1F0F;
      letter-spacing: -0.5px;
    }

    .page-header p {
      color: #845236;
      margin: 0;
      font-size: 16px;
    }

    .broadcasts-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding: 16px 20px;
      background: #FFFFFF;
      border-radius: 16px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(58, 31, 15, 0.08);
    }

    .toolbar-left {
      display: flex;
      gap: 12px;
      align-items: center;
      flex: 1;
    }

    .search-wrapper {
      position: relative;
      flex: 1;
      max-width: 400px;
    }

    .search-icon {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      color: #845236;
      font-size: 18px;
    }

    .search-input {
      width: 100%;
      padding: 10px 14px 10px 42px;
      border: 2px solid rgba(58, 31, 15, 0.12);
      border-radius: 12px;
      font-size: 14px;
      background: #FFFFFF;
      color: #3A1F0F;
      transition: all 200ms ease;
    }

    .search-input:focus {
      outline: none;
      border-color: #FF6B35;
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
    }

    .filter-select {
      padding: 10px 14px;
      border: 2px solid rgba(58, 31, 15, 0.12);
      border-radius: 12px;
      background: #FFFFFF;
      color: #3A1F0F;
      font-size: 14px;
      cursor: pointer;
      min-width: 160px;
    }

    .toolbar-right {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .broadcasts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 20px;
    }

    .broadcast-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 2px solid rgba(58, 31, 15, 0.08);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .broadcast-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      border-color: rgba(255, 107, 53, 0.3);
    }

    .broadcast-header {
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .broadcast-title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 12px;
      gap: 12px;
    }

    .broadcast-title-row h3 {
      font-size: 20px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0;
      flex: 1;
    }

    .broadcast-meta {
      display: flex;
      gap: 16px;
      align-items: center;
    }

    .broadcast-template {
      font-size: 14px;
      color: #845236;
      font-weight: 500;
    }

    .broadcast-date {
      font-size: 12px;
      color: #845236;
    }

    .broadcast-body {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-bottom: 20px;
    }

    .broadcast-stat {
      padding: 12px;
      background: rgba(58, 31, 15, 0.03);
      border-radius: 10px;
    }

    .stat-label {
      font-size: 12px;
      color: #845236;
      font-weight: 500;
      margin-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: #3A1F0F;
    }

    .broadcast-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 16px;
      border-top: 1px solid rgba(58, 31, 15, 0.1);
    }

    .broadcast-schedule {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .schedule-label {
      font-size: 12px;
      color: #845236;
      font-weight: 500;
    }

    .schedule-value {
      font-size: 13px;
      color: #3A1F0F;
      font-weight: 600;
    }

    .broadcast-actions {
      display: flex;
      gap: 8px;
    }

    .btn-icon {
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #845236;
      font-size: 16px;
      transition: all 200ms ease;
    }

    .btn-icon:hover {
      background: rgba(58, 31, 15, 0.08);
      color: #FF6B35;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      background: #FFFFFF;
      border-radius: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
      opacity: 0.6;
    }

    .empty-state h3 {
      font-size: 24px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0 0 8px 0;
    }

    .empty-state p {
      font-size: 16px;
      color: #845236;
      margin: 0 0 24px 0;
    }

    .btn {
      padding: 12px 20px;
      border-radius: 12px;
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
export class BroadcastsComponent {
  searchTerm = '';
  selectedStatus = signal<string>('');

  filteredBroadcasts = computed(() => {
    let filtered = this.broadcasts();
    
    if (this.searchTerm) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(b => 
        b.name.toLowerCase().includes(search) ||
        b.templateName.toLowerCase().includes(search)
      );
    }
    
    if (this.selectedStatus()) {
      filtered = filtered.filter(b => b.status === this.selectedStatus());
    }
    
    return filtered;
  });

  broadcasts = signal<Broadcast[]>([
    {
      id: '1',
      name: 'Weekly Newsletter',
      templateId: 't1',
      templateName: 'Newsletter Template',
      audience: {
        type: 'all',
        estimatedCount: 1000
      },
      status: 'sent',
      scheduledAt: new Date(Date.now() - 3 * 24 * 60 * 60000),
      sentAt: new Date(Date.now() - 3 * 24 * 60 * 60000),
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60000),
      createdBy: 'user1',
      analytics: {
        total: 1000,
        sent: 980,
        delivered: 950,
        read: 720,
        failed: 20
      }
    },
    {
      id: '2',
      name: 'Product Launch',
      templateId: 't2',
      templateName: 'Product Announcement',
      audience: {
        type: 'tags',
        tagIds: ['vip', 'customer'],
        estimatedCount: 500
      },
      status: 'scheduled',
      scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60000),
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60000),
      createdBy: 'user1'
    },
    {
      id: '3',
      name: 'Holiday Promotion',
      templateId: 't3',
      templateName: 'Holiday Sale',
      audience: {
        type: 'all',
        estimatedCount: 2500
      },
      status: 'draft',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60000),
      createdBy: 'user1'
    },
    {
      id: '4',
      name: 'Customer Feedback Request',
      templateId: 't4',
      templateName: 'Feedback Template',
      audience: {
        type: 'tags',
        tagIds: ['customer'],
        estimatedCount: 800
      },
      status: 'sent',
      scheduledAt: new Date(Date.now() - 7 * 24 * 60 * 60000),
      sentAt: new Date(Date.now() - 7 * 24 * 60 * 60000),
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60000),
      createdBy: 'user1',
      analytics: {
        total: 800,
        sent: 780,
        delivered: 750,
        read: 520,
        failed: 30
      }
    }
  ]);

  getStatusVariant(status: string): 'success' | 'warning' | 'primary' | 'gray' {
    switch (status) {
      case 'sent': return 'success';
      case 'scheduled': return 'warning';
      case 'draft': return 'gray';
      case 'completed': return 'success';
      default: return 'primary';
    }
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  formatDateTime(date: Date): string {
    return date.toLocaleString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
