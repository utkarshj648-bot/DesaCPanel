import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, FormsModule, MainLayoutComponent, BadgeComponent],
  template: `
    <app-main-layout>
      <div class="analytics-container">
        <div class="page-header">
          <div>
            <h1>Analytics</h1>
            <p>Track your performance metrics and insights</p>
          </div>
          <div class="header-actions">
            <select class="filter-select" [(ngModel)]="selectedPeriod">
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button class="btn btn-outline">Export Report</button>
          </div>
        </div>

        <div class="metrics-grid">
          <div class="metric-card" *ngFor="let metric of metrics()">
            <div class="metric-header">
              <div class="metric-icon">{{ metric.icon }}</div>
              <div class="metric-label">{{ metric.label }}</div>
            </div>
            <div class="metric-value">{{ metric.value }}</div>
            <div class="metric-change" [class.positive]="metric.change > 0" [class.negative]="metric.change < 0">
              <span class="change-icon">{{ metric.change > 0 ? '↑' : '↓' }}</span>
              <span>{{ Math.abs(metric.change) }}% from last period</span>
            </div>
          </div>
        </div>

        <div class="charts-grid">
          <div class="chart-card">
            <div class="chart-header">
              <h3>Conversations Volume</h3>
              <select class="chart-filter">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div class="chart-placeholder">
              <div class="chart-visualization">
                <div class="chart-bar" *ngFor="let bar of conversationBars()" [style.height.%]="bar"></div>
              </div>
            </div>
          </div>

          <div class="chart-card">
            <div class="chart-header">
              <h3>Response Time</h3>
              <select class="chart-filter">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div class="chart-placeholder">
              <div class="chart-visualization">
                <div class="chart-line" *ngFor="let point of responseTimePoints()" [style.left.%]="point.x" [style.bottom.%]="point.y"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="analytics-tables">
          <div class="table-card">
            <div class="table-header">
              <h3>Top Agents</h3>
            </div>
            <div class="table-content">
              <div *ngFor="let agent of topAgents()" class="table-row">
                <div class="row-avatar">{{ agent.name[0] }}</div>
                <div class="row-content">
                  <div class="row-name">{{ agent.name }}</div>
                  <div class="row-meta">{{ agent.conversations }} conversations</div>
                </div>
                <div class="row-value">
                  <app-badge variant="success">{{ agent.rating }}%</app-badge>
                </div>
              </div>
            </div>
          </div>

          <div class="table-card">
            <div class="table-header">
              <h3>Broadcast Performance</h3>
            </div>
            <div class="table-content">
              <div *ngFor="let broadcast of broadcastPerformance()" class="table-row">
                <div class="row-content">
                  <div class="row-name">{{ broadcast.name }}</div>
                  <div class="row-meta">{{ broadcast.recipients }} recipients</div>
                </div>
                <div class="row-stats">
                  <div class="stat-item">
                    <span class="stat-label">Sent</span>
                    <span class="stat-number">{{ broadcast.sent }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-label">Read</span>
                    <span class="stat-number">{{ broadcast.read }}</span>
                  </div>
                </div>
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

    .analytics-container {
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
      margin-bottom: 32px;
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

    .header-actions {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }

    .metric-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(58, 31, 15, 0.08);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .metric-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    }

    .metric-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }

    .metric-icon {
      font-size: 32px;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.25);
    }

    .metric-label {
      font-size: 14px;
      color: #845236;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .metric-value {
      font-size: 36px;
      font-weight: 700;
      color: #3A1F0F;
      margin-bottom: 8px;
      line-height: 1.2;
    }

    .metric-change {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 500;
    }

    .metric-change.positive {
      color: #10B981;
    }

    .metric-change.negative {
      color: #EF4444;
    }

    .change-icon {
      font-size: 16px;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .chart-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(58, 31, 15, 0.08);
    }

    .chart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .chart-header h3 {
      font-size: 18px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0;
    }

    .chart-filter {
      padding: 8px 12px;
      border: 2px solid rgba(58, 31, 15, 0.12);
      border-radius: 8px;
      background: #FFFFFF;
      color: #3A1F0F;
      font-size: 14px;
      cursor: pointer;
    }

    .chart-placeholder {
      height: 300px;
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      padding: 20px;
      background: rgba(58, 31, 15, 0.02);
      border-radius: 12px;
    }

    .chart-visualization {
      width: 100%;
      height: 100%;
      position: relative;
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      gap: 8px;
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, #FF6B35 0%, #FF8C42 100%);
      border-radius: 4px 4px 0 0;
      min-height: 20px;
      transition: all 200ms ease;
    }

    .chart-bar:hover {
      opacity: 0.8;
    }

    .chart-line {
      position: absolute;
      width: 4px;
      height: 4px;
      background: #FF6B35;
      border-radius: 50%;
    }

    .analytics-tables {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 24px;
    }

    .table-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(58, 31, 15, 0.08);
    }

    .table-header {
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .table-header h3 {
      font-size: 18px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0;
    }

    .table-content {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .table-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 10px;
      transition: all 200ms ease;
    }

    .table-row:hover {
      background: rgba(58, 31, 15, 0.03);
    }

    .row-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      flex-shrink: 0;
    }

    .row-content {
      flex: 1;
      min-width: 0;
    }

    .row-name {
      font-weight: 600;
      color: #3A1F0F;
      margin-bottom: 4px;
      font-size: 14px;
    }

    .row-meta {
      font-size: 12px;
      color: #845236;
    }

    .row-value {
      flex-shrink: 0;
    }

    .row-stats {
      display: flex;
      gap: 16px;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
    }

    .stat-label {
      font-size: 11px;
      color: #845236;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-number {
      font-size: 16px;
      font-weight: 600;
      color: #3A1F0F;
    }

    .filter-select {
      padding: 10px 14px;
      border: 2px solid rgba(58, 31, 15, 0.12);
      border-radius: 12px;
      background: #FFFFFF;
      color: #3A1F0F;
      font-size: 14px;
      cursor: pointer;
    }

    .btn {
      padding: 10px 20px;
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
    }

    .btn-outline:hover {
      background: rgba(255, 107, 53, 0.05);
    }
  `]
})
export class AnalyticsComponent {
  Math = Math;
  selectedPeriod = signal<string>('30d');

  metrics = signal([
    { icon: '💬', label: 'Total Conversations', value: '1,234', change: 12 },
    { icon: '📨', label: 'Messages Sent', value: '5,678', change: 8 },
    { icon: '⏱️', label: 'Avg Response Time', value: '2.5m', change: -5 },
    { icon: '✅', label: 'Resolved Today', value: '89', change: 15 },
    { icon: '👥', label: 'Active Agents', value: '12', change: 0 },
    { icon: '📊', label: 'Satisfaction Rate', value: '94%', change: 3 }
  ]);

  conversationBars = signal([65, 78, 82, 75, 88, 92, 85, 95, 88, 82, 90, 85]);

  responseTimePoints = signal([
    { x: 0, y: 20 },
    { x: 20, y: 35 },
    { x: 40, y: 25 },
    { x: 60, y: 40 },
    { x: 80, y: 30 },
    { x: 100, y: 45 }
  ]);

  topAgents = signal([
    { name: 'John Doe', conversations: 234, rating: 98 },
    { name: 'Jane Smith', conversations: 198, rating: 96 },
    { name: 'Mike Johnson', conversations: 187, rating: 94 },
    { name: 'Sarah Williams', conversations: 165, rating: 92 }
  ]);

  broadcastPerformance = signal([
    { name: 'Weekly Newsletter', recipients: 1000, sent: 980, read: 720 },
    { name: 'Product Launch', recipients: 500, sent: 490, read: 380 },
    { name: 'Holiday Promotion', recipients: 2500, sent: 2450, read: 1950 }
  ]);
}
