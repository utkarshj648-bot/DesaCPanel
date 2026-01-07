import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  connected: boolean;
  category: string;
}

@Component({
  selector: 'app-integrations',
  standalone: true,
  imports: [CommonModule, FormsModule, MainLayoutComponent, BadgeComponent],
  template: `
    <app-main-layout>
      <div class="integrations-container">
        <div class="page-header">
          <div>
            <h1>Integrations</h1>
            <p>Connect with external services and platforms</p>
          </div>
          <div class="header-actions">
            <div class="search-wrapper">
              <span class="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search integrations..."
                class="search-input"
                [(ngModel)]="searchTerm"
              />
            </div>
            <select class="filter-select" [(ngModel)]="selectedCategory">
              <option value="">All Categories</option>
              <option value="ecommerce">E-commerce</option>
              <option value="automation">Automation</option>
              <option value="analytics">Analytics</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div class="integrations-grid">
          <div
            *ngFor="let integration of filteredIntegrations()"
            class="integration-card"
            [class.connected]="integration.connected"
          >
            <div class="integration-header">
              <div class="integration-icon">{{ integration.icon }}</div>
              <div class="integration-badge">
                <app-badge [variant]="integration.connected ? 'success' : 'gray'">
                  {{ integration.connected ? 'Connected' : 'Not Connected' }}
                </app-badge>
              </div>
            </div>
            <div class="integration-body">
              <h3>{{ integration.name }}</h3>
              <p>{{ integration.description }}</p>
              <div class="integration-category">
                <span class="category-badge">{{ integration.category }}</span>
              </div>
            </div>
            <div class="integration-footer">
              <button
                class="btn"
                [class.btn-primary]="!integration.connected"
                [class.btn-outline]="integration.connected"
                (click)="toggleConnection(integration)"
              >
                {{ integration.connected ? 'Manage' : 'Connect' }}
              </button>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="filteredIntegrations().length === 0">
          <div class="empty-icon">🔗</div>
          <h3>No integrations found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      </div>
    </app-main-layout>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .integrations-container {
      max-width: 1400px;
      margin: 0 auto;
      width: 100%;
      padding: 24px;
      background: #FFF9F5;
      min-height: calc(100vh - 160px);
    }

    .page-header {
      margin-bottom: 32px;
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
      margin: 0 0 20px 0;
      font-size: 16px;
    }

    .header-actions {
      display: flex;
      gap: 12px;
      align-items: center;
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
      min-width: 180px;
    }

    .integrations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }

    .integration-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 2px solid rgba(58, 31, 15, 0.08);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
    }

    .integration-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      border-color: rgba(255, 107, 53, 0.3);
    }

    .integration-card.connected {
      border-left: 4px solid #10B981;
    }

    .integration-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
    }

    .integration-icon {
      font-size: 48px;
      width: 72px;
      height: 72px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      border-radius: 16px;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.25);
    }

    .integration-badge {
      flex-shrink: 0;
    }

    .integration-body {
      flex: 1;
      margin-bottom: 20px;
    }

    .integration-body h3 {
      font-size: 20px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0 0 8px 0;
    }

    .integration-body p {
      font-size: 14px;
      color: #845236;
      margin: 0 0 12px 0;
      line-height: 1.5;
    }

    .integration-category {
      margin-top: 12px;
    }

    .category-badge {
      display: inline-block;
      padding: 4px 10px;
      background: rgba(58, 31, 15, 0.08);
      border-radius: 6px;
      font-size: 11px;
      color: #845236;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .integration-footer {
      margin-top: auto;
    }

    .btn {
      width: 100%;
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
      margin: 0;
    }
  `]
})
export class IntegrationsComponent {
  searchTerm = '';
  selectedCategory = signal<string>('');

  filteredIntegrations = computed(() => {
    let filtered = this.integrations();
    
    if (this.searchTerm) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(i => 
        i.name.toLowerCase().includes(search) ||
        i.description.toLowerCase().includes(search)
      );
    }
    
    if (this.selectedCategory()) {
      filtered = filtered.filter(i => i.category === this.selectedCategory());
    }
    
    return filtered;
  });

  integrations = signal<Integration[]>([
    {
      id: '1',
      name: 'Shopify',
      description: 'Sync orders and customer data from your Shopify store',
      icon: '🛍️',
      connected: false,
      category: 'ecommerce'
    },
    {
      id: '2',
      name: 'WooCommerce',
      description: 'Connect your WooCommerce store and sync products',
      icon: '🛒',
      connected: true,
      category: 'ecommerce'
    },
    {
      id: '3',
      name: 'Zapier',
      description: 'Automate workflows with Zapier integrations',
      icon: '⚡',
      connected: false,
      category: 'automation'
    },
    {
      id: '4',
      name: 'Webhooks',
      description: 'Custom webhook integrations for real-time events',
      icon: '🔗',
      connected: false,
      category: 'automation'
    },
    {
      id: '5',
      name: 'Google Analytics',
      description: 'Track and analyze your WhatsApp campaign performance',
      icon: '📊',
      connected: false,
      category: 'analytics'
    },
    {
      id: '6',
      name: 'Mailchimp',
      description: 'Sync contacts and campaigns with Mailchimp',
      icon: '📧',
      connected: true,
      category: 'other'
    },
    {
      id: '7',
      name: 'HubSpot',
      description: 'Integrate with HubSpot CRM for seamless contact management',
      icon: '🎯',
      connected: true,
      category: 'other'
    },
    {
      id: '8',
      name: 'Stripe',
      description: 'Connect Stripe for payment processing and order tracking',
      icon: '💳',
      connected: false,
      category: 'ecommerce'
    }
  ]);

  toggleConnection(integration: Integration): void {
    // Toggle connection status
    this.integrations.update(list => 
      list.map(i => 
        i.id === integration.id 
          ? { ...i, connected: !i.connected }
          : i
      )
    );
  }
}
