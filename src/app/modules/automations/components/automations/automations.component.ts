import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { Automation } from '../../../../core/models/automation.model';

@Component({
  selector: 'app-automations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MainLayoutComponent,
    BadgeComponent
  ],
  template: `
    <app-main-layout>
      <div class="automations-container">
        <div class="page-header">
          <div>
            <h1>Automations</h1>
            <p>Create automated workflows for your conversations</p>
          </div>
          <button class="btn btn-primary">+ Create Automation</button>
        </div>

        <div class="automations-toolbar">
          <div class="toolbar-left">
            <div class="search-wrapper">
              <span class="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search automations..."
                class="search-input"
                [(ngModel)]="searchTerm"
              />
            </div>
            <select class="filter-select" [(ngModel)]="selectedStatus">
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div class="toolbar-right">
            <button class="btn btn-outline">Bulk Actions</button>
          </div>
        </div>

        <div class="automations-grid">
          <div
            *ngFor="let automation of filteredAutomations()"
            class="automation-card"
            [class.active]="automation.isActive"
          >
            <div class="automation-header">
              <div class="automation-title-row">
                <h3>{{ automation.name }}</h3>
                <app-badge [variant]="automation.isActive ? 'success' : 'gray'">
                  {{ automation.isActive ? 'Active' : 'Inactive' }}
                </app-badge>
              </div>
              <p class="automation-description">{{ automation.description }}</p>
            </div>
            <div class="automation-body">
              <div class="automation-stat">
                <div class="stat-label">Trigger</div>
                <div class="stat-value">New Contact</div>
              </div>
              <div class="automation-stat">
                <div class="stat-label">Actions</div>
                <div class="stat-value">Send Message</div>
              </div>
            </div>
            <div class="automation-footer">
              <div class="automation-meta">
                <span class="meta-label">Created:</span>
                <span class="meta-value">{{ formatDate(automation.createdAt) }}</span>
              </div>
              <div class="automation-actions">
                <button class="btn-icon" title="Edit">✏️</button>
                <button class="btn-icon" title="Duplicate">📋</button>
                <button class="btn-icon" title="Delete">🗑️</button>
              </div>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="filteredAutomations().length === 0">
          <div class="empty-icon">⚙️</div>
          <h3>No automations found</h3>
          <p>Create your first automation to automate your workflows</p>
          <button class="btn btn-primary">+ Create Automation</button>
        </div>
      </div>
    </app-main-layout>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .automations-container {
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

    .automations-toolbar {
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

    .automations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 20px;
    }

    .automation-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 2px solid rgba(58, 31, 15, 0.08);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .automation-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      border-color: rgba(255, 107, 53, 0.3);
    }

    .automation-card.active {
      border-left: 4px solid #10B981;
    }

    .automation-header {
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .automation-title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;
      gap: 12px;
    }

    .automation-title-row h3 {
      font-size: 20px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0;
      flex: 1;
    }

    .automation-description {
      font-size: 14px;
      color: #845236;
      margin: 0;
      line-height: 1.5;
    }

    .automation-body {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-bottom: 20px;
    }

    .automation-stat {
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
      font-size: 14px;
      font-weight: 600;
      color: #3A1F0F;
    }

    .automation-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 16px;
      border-top: 1px solid rgba(58, 31, 15, 0.1);
    }

    .automation-meta {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .meta-label {
      font-size: 12px;
      color: #845236;
      font-weight: 500;
    }

    .meta-value {
      font-size: 13px;
      color: #3A1F0F;
      font-weight: 500;
    }

    .automation-actions {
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
export class AutomationsComponent {
  searchTerm = '';
  selectedStatus = signal<string>('');

  filteredAutomations = computed(() => {
    let filtered = this.automations();
    
    if (this.searchTerm) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(a => 
        a.name.toLowerCase().includes(search) ||
        (a.description && a.description.toLowerCase().includes(search))
      );
    }
    
    if (this.selectedStatus()) {
      const isActive = this.selectedStatus() === 'active';
      filtered = filtered.filter(a => a.isActive === isActive);
    }
    
    return filtered;
  });

  automations = signal<Automation[]>([
    {
      id: '1',
      name: 'Welcome Message Flow',
      description: 'Automatically sends welcome message to new contacts',
      isActive: true,
      flow: { nodes: [], edges: [] },
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60000),
      createdBy: 'user1'
    },
    {
      id: '2',
      name: 'Order Follow-up',
      description: 'Follows up on orders after 24 hours',
      isActive: true,
      flow: { nodes: [], edges: [] },
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60000),
      createdBy: 'user1'
    },
    {
      id: '3',
      name: 'Inactive Customer Reminder',
      description: 'Reminds inactive customers about new products',
      isActive: false,
      flow: { nodes: [], edges: [] },
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60000),
      createdBy: 'user1'
    },
    {
      id: '4',
      name: 'Support Ticket Auto-Assign',
      description: 'Automatically assigns support tickets based on tags',
      isActive: true,
      flow: { nodes: [], edges: [] },
      createdAt: new Date(Date.now() - 12 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60000),
      createdBy: 'user1'
    },
    {
      id: '5',
      name: 'Abandoned Cart Recovery',
      description: 'Sends reminder messages for abandoned carts',
      isActive: true,
      flow: { nodes: [], edges: [] },
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60000),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60000),
      createdBy: 'user1'
    }
  ]);

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}
