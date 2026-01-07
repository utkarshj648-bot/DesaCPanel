import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { DataTableComponent, TableColumn } from '../../../../shared/components/data-table/data-table.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { TagComponent } from '../../../../shared/components/tag/tag.component';
import { WhatsAppTemplate } from '../../../../core/models/template.model';

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MainLayoutComponent,
    DataTableComponent,
    BadgeComponent,
    TagComponent
  ],
  template: `
    <app-main-layout>
      <div class="templates-container">
        <div class="page-header">
          <div>
            <h1>Templates</h1>
            <p>Manage your WhatsApp message templates</p>
          </div>
          <button class="btn btn-primary">+ Create Template</button>
        </div>

        <div class="templates-toolbar">
          <div class="toolbar-left">
            <div class="search-wrapper">
              <span class="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search templates..."
                class="search-input"
                [(ngModel)]="searchTerm"
              />
            </div>
            <select class="filter-select" [(ngModel)]="selectedCategory">
              <option value="">All Categories</option>
              <option value="Marketing">Marketing</option>
              <option value="Support">Support</option>
              <option value="Transactional">Transactional</option>
              <option value="Utility">Utility</option>
            </select>
            <select class="filter-select" [(ngModel)]="selectedStatus">
              <option value="">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div class="toolbar-right">
            <button class="btn btn-outline">Bulk Actions</button>
          </div>
        </div>

        <div class="templates-content">
          <div class="templates-grid">
            <div
              *ngFor="let template of filteredTemplates()"
              class="template-card"
              (click)="selectTemplate(template)"
              [class.selected]="selectedTemplate()?.id === template.id"
            >
              <div class="template-header">
                <div class="template-title-row">
                  <h3>{{ template.name }}</h3>
                  <app-badge [variant]="getStatusVariant(template.status)">
                    {{ template.status }}
                  </app-badge>
                </div>
                <div class="template-meta">
                  <span class="template-category">{{ template.category }}</span>
                  <span class="template-language">{{ template.language.toUpperCase() }}</span>
                </div>
              </div>
              <div class="template-body">
                <p class="template-preview">{{ template.body }}</p>
              </div>
              <div class="template-footer">
                <div class="template-actions">
                  <button class="btn-icon" title="Preview">👁️</button>
                  <button class="btn-icon" title="Edit">✏️</button>
                  <button class="btn-icon" title="Duplicate">📋</button>
                  <button class="btn-icon" title="Delete">🗑️</button>
                </div>
                <div class="template-date">
                  Created {{ formatDate(template.createdAt) }}
                </div>
              </div>
            </div>
          </div>

          <aside class="template-sidebar" *ngIf="selectedTemplate()">
            <div class="sidebar-header">
              <h3>Template Details</h3>
              <button class="btn-icon" (click)="closeSidebar()">✕</button>
            </div>
            <div class="template-details">
              <div class="detail-section">
                <label>Name</label>
                <div class="detail-value">{{ selectedTemplate()!.name }}</div>
              </div>
              <div class="detail-section">
                <label>Category</label>
                <div class="detail-value">
                  <app-badge variant="primary">{{ selectedTemplate()!.category }}</app-badge>
                </div>
              </div>
              <div class="detail-section">
                <label>Status</label>
                <div class="detail-value">
                  <app-badge [variant]="getStatusVariant(selectedTemplate()!.status)">
                    {{ selectedTemplate()!.status }}
                  </app-badge>
                </div>
              </div>
              <div class="detail-section">
                <label>Language</label>
                <div class="detail-value">{{ selectedTemplate()!.language.toUpperCase() }}</div>
              </div>
              <div class="detail-section">
                <label>Body</label>
                <div class="template-body-preview">{{ selectedTemplate()!.body }}</div>
              </div>
              <div class="detail-section">
                <label>Created</label>
                <div class="detail-value">{{ formatDate(selectedTemplate()!.createdAt) }}</div>
              </div>
              <div class="detail-section">
                <label>Last Updated</label>
                <div class="detail-value">{{ formatDate(selectedTemplate()!.updatedAt) }}</div>
              </div>
            </div>
            <div class="template-actions-sidebar">
              <button class="btn btn-primary">Edit Template</button>
              <button class="btn btn-outline">Use Template</button>
              <button class="btn btn-outline">Duplicate</button>
            </div>
          </aside>
        </div>
      </div>
    </app-main-layout>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .templates-container {
      max-width: 1600px;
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

    .templates-toolbar {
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

    .templates-content {
      display: flex;
      gap: 24px;
    }

    .templates-grid {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      gap: 20px;
    }

    .template-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 2px solid rgba(58, 31, 15, 0.08);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
    }

    .template-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      border-color: rgba(255, 107, 53, 0.3);
    }

    .template-card.selected {
      border-color: #FF6B35;
      box-shadow: 0 4px 16px rgba(255, 107, 53, 0.25);
    }

    .template-header {
      margin-bottom: 16px;
    }

    .template-title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;
      gap: 12px;
    }

    .template-title-row h3 {
      font-size: 18px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0;
      flex: 1;
    }

    .template-meta {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .template-category {
      font-size: 12px;
      color: #845236;
      font-weight: 500;
      padding: 4px 10px;
      background: rgba(255, 107, 53, 0.1);
      border-radius: 6px;
    }

    .template-language {
      font-size: 12px;
      color: #845236;
      font-weight: 500;
    }

    .template-body {
      margin-bottom: 16px;
    }

    .template-preview {
      font-size: 14px;
      color: #3A1F0F;
      line-height: 1.6;
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .template-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 16px;
      border-top: 1px solid rgba(58, 31, 15, 0.1);
    }

    .template-actions {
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

    .template-date {
      font-size: 12px;
      color: #845236;
    }

    .template-sidebar {
      width: 360px;
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(58, 31, 15, 0.08);
      display: flex;
      flex-direction: column;
      max-height: calc(100vh - 300px);
    }

    .sidebar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .sidebar-header h3 {
      font-size: 20px;
      font-weight: 600;
      margin: 0;
      color: #3A1F0F;
    }

    .template-details {
      flex: 1;
      overflow-y: auto;
    }

    .detail-section {
      margin-bottom: 20px;
    }

    .detail-section label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: #845236;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .detail-value {
      font-size: 14px;
      color: #3A1F0F;
      font-weight: 500;
    }

    .template-body-preview {
      font-size: 14px;
      color: #3A1F0F;
      line-height: 1.6;
      padding: 12px;
      background: rgba(58, 31, 15, 0.03);
      border-radius: 8px;
      white-space: pre-wrap;
    }

    .template-actions-sidebar {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: auto;
      padding-top: 20px;
      border-top: 1px solid rgba(58, 31, 15, 0.1);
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
export class TemplatesComponent {
  searchTerm = '';
  selectedCategory = signal<string>('');
  selectedStatus = signal<string>('');
  selectedTemplate = signal<WhatsAppTemplate | null>(null);

  filteredTemplates = computed(() => {
    let filtered = this.templates();
    
    if (this.searchTerm) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(t => 
        t.name.toLowerCase().includes(search) ||
        t.body.toLowerCase().includes(search)
      );
    }
    
    if (this.selectedCategory()) {
      filtered = filtered.filter(t => t.category === this.selectedCategory());
    }
    
    if (this.selectedStatus()) {
      filtered = filtered.filter(t => t.status === this.selectedStatus());
    }
    
    return filtered;
  });

  templates = signal<WhatsAppTemplate[]>([
    {
      id: '1',
      name: 'Welcome Message',
      category: 'Marketing',
      language: 'en',
      status: 'approved',
      body: 'Welcome to {{company}}! We\'re excited to have you. Get started by exploring our features.',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60000)
    },
    {
      id: '2',
      name: 'Order Confirmation',
      category: 'Transactional',
      language: 'en',
      status: 'approved',
      body: 'Your order #{{orderId}} has been confirmed. Expected delivery: {{date}}. Track your order: {{link}}',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60000)
    },
    {
      id: '3',
      name: 'Support Response',
      category: 'Support',
      language: 'en',
      status: 'pending',
      body: 'Thank you for contacting us. We\'ll get back to you soon. Your ticket #{{ticketId}} has been created.',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60000)
    },
    {
      id: '4',
      name: 'Payment Reminder',
      category: 'Transactional',
      language: 'en',
      status: 'approved',
      body: 'Hi {{name}}, this is a reminder that your payment of {{amount}} is due on {{date}}. Please pay here: {{link}}',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60000)
    },
    {
      id: '5',
      name: 'Product Launch Announcement',
      category: 'Marketing',
      language: 'en',
      status: 'approved',
      body: '🎉 Exciting news! We\'ve just launched {{productName}}. Check it out: {{link}} Limited time offer: {{discount}}% off!',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60000)
    },
    {
      id: '6',
      name: 'Appointment Reminder',
      category: 'Utility',
      language: 'en',
      status: 'approved',
      body: 'Reminder: You have an appointment on {{date}} at {{time}}. Location: {{location}}. Reply CONFIRM to confirm.',
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 14 * 24 * 60 * 60000)
    },
    {
      id: '7',
      name: 'Shipping Notification',
      category: 'Transactional',
      language: 'en',
      status: 'approved',
      body: 'Great news! Your order #{{orderId}} has been shipped. Track it here: {{trackingLink}}. Expected delivery: {{date}}',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60000)
    },
    {
      id: '8',
      name: 'Feedback Request',
      category: 'Marketing',
      language: 'en',
      status: 'pending',
      body: 'Hi {{name}}, we\'d love to hear your feedback about your recent experience. Please rate us: {{link}}',
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60000)
    }
  ]);

  selectTemplate(template: WhatsAppTemplate): void {
    this.selectedTemplate.set(template);
  }

  closeSidebar(): void {
    this.selectedTemplate.set(null);
  }

  getStatusVariant(status: string): 'success' | 'warning' | 'error' | 'primary' {
    switch (status) {
      case 'approved': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'error';
      default: return 'primary';
    }
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}
