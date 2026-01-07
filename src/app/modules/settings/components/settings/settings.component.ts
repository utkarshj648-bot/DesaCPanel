import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, MainLayoutComponent, BadgeComponent],
  template: `
    <app-main-layout>
      <div class="settings-container">
        <div class="page-header">
          <div>
            <h1>Settings</h1>
            <p>Manage your account and workspace settings</p>
          </div>
        </div>

        <div class="settings-grid">
          <div class="settings-card">
            <div class="card-icon">🏢</div>
            <h3>Business Profile</h3>
            <p>Manage your business information, logo, and contact details</p>
            <div class="card-status">
              <app-badge variant="success">Configured</app-badge>
            </div>
            <button class="btn btn-outline">Configure</button>
          </div>

          <div class="settings-card">
            <div class="card-icon">👥</div>
            <h3>Team Members</h3>
            <p>Manage team members, roles, and permissions</p>
            <div class="card-status">
              <app-badge variant="primary">12 members</app-badge>
            </div>
            <button class="btn btn-outline">Manage</button>
          </div>

          <div class="settings-card">
            <div class="card-icon">📱</div>
            <h3>WhatsApp Numbers</h3>
            <p>Connect and manage your WhatsApp Business numbers</p>
            <div class="card-status">
              <app-badge variant="success">3 connected</app-badge>
            </div>
            <button class="btn btn-outline">Manage</button>
          </div>

          <div class="settings-card">
            <div class="card-icon">🔑</div>
            <h3>API Keys</h3>
            <p>Generate and manage API keys for integrations</p>
            <div class="card-status">
              <app-badge variant="warning">2 active</app-badge>
            </div>
            <button class="btn btn-outline">Manage</button>
          </div>

          <div class="settings-card">
            <div class="card-icon">🔔</div>
            <h3>Notifications</h3>
            <p>Configure email and in-app notification preferences</p>
            <div class="card-status">
              <app-badge variant="success">Enabled</app-badge>
            </div>
            <button class="btn btn-outline">Configure</button>
          </div>

          <div class="settings-card">
            <div class="card-icon">🔗</div>
            <h3>Webhooks</h3>
            <p>Set up webhooks for real-time event notifications</p>
            <div class="card-status">
              <app-badge variant="gray">Not configured</app-badge>
            </div>
            <button class="btn btn-outline">Configure</button>
          </div>

          <div class="settings-card">
            <div class="card-icon">🌐</div>
            <h3>Integrations</h3>
            <p>Connect with Shopify, WooCommerce, and other platforms</p>
            <div class="card-status">
              <app-badge variant="primary">3 connected</app-badge>
            </div>
            <button class="btn btn-outline">Manage</button>
          </div>

          <div class="settings-card">
            <div class="card-icon">💳</div>
            <h3>Billing</h3>
            <p>Manage subscription, payment methods, and invoices</p>
            <div class="card-status">
              <app-badge variant="success">Active</app-badge>
            </div>
            <button class="btn btn-outline">Manage</button>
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

    .settings-container {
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
      margin: 0;
      font-size: 16px;
    }

    .settings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }

    .settings-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 2px solid rgba(58, 31, 15, 0.08);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
    }

    .settings-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      border-color: rgba(255, 107, 53, 0.3);
    }

    .card-icon {
      font-size: 40px;
      width: 64px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      border-radius: 16px;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.25);
      margin-bottom: 16px;
    }

    .settings-card h3 {
      font-size: 20px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0 0 8px 0;
    }

    .settings-card p {
      color: #845236;
      margin: 0 0 16px 0;
      font-size: 14px;
      line-height: 1.5;
      flex: 1;
    }

    .card-status {
      margin-bottom: 16px;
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

    .btn-outline {
      background: #FFFFFF;
      color: #FF6B35;
      border: 2px solid #FF6B35;
      width: 100%;
    }

    .btn-outline:hover {
      background: rgba(255, 107, 53, 0.05);
    }
  `]
})
export class SettingsComponent {}
