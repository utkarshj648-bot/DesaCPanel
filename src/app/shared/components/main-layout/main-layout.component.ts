import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="main-layout-container">
      <div class="main-content-wrapper">
        <aside class="sidebar">
          <div class="sidebar-content">
            <div class="logo-container">
              <div class="logo-image"></div>
            </div>
            <a
              *ngFor="let item of menuItems"
              [routerLink]="item.route"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: item.exact ?? false }"
              class="sidebar-item"
              [class.logo-item]="item.route === '/dashboard'"
            >
              <span>{{ item.label }}</span>
            </a>
          </div>
        </aside>

        <div class="content-section">
          <header class="topbar">
            <div class="topbar-content">
              <h1 class="topbar-title">{{ currentPageTitle() }}</h1>
              <div class="topbar-actions">
                <button class="logout-btn" (click)="logout()">Logout</button>
              </div>
            </div>
          </header>

          <main class="content-area">
            <ng-content></ng-content>
          </main>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .main-layout-container {
      display: flex;
      height: 100vh;
      max-height: 100vh;
      overflow: hidden;
      background: #FAF8F3;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      padding: 20px;
    }

    .main-content-wrapper {
      flex: 1;
      display: flex;
      flex-direction: row;
      min-width: 0;
      background: white;
      border-radius: 30px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .sidebar {
      width: 250px;
      background: linear-gradient(180deg, #5C3D2E 0%, #8B5A3C 50%, #A67C52 100%) !important;
      border-radius: 30px 0 0 30px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
      position: relative;
    }

    .sidebar-content {
      padding: 1.5rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      align-items: center;
    }

    .logo-container {
      width: 80px;
      height: 80px;
      margin-bottom: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      border: 3px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      background: white;
    }

    .sidebar-item {
      width: 100%;
      padding: 14px 20px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      text-align: left;
      color: white;
      background: rgba(139, 90, 60, 0.6);
      font-family: inherit;
      backdrop-filter: blur(10px);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      text-decoration: none;
      display: block;
    }

    .sidebar-item.logo-item {
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      color: white;
      margin-bottom: 0.5rem;
      border: 2px solid rgba(255, 255, 255, 0.4);
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1);
    }

    .sidebar-item:not(.logo-item) {
      background: rgba(139, 90, 60, 0.7);
      color: white;
      border-radius: 12px;
      border: 2px solid rgba(255, 255, 255, 0.25);
    }

    .sidebar-item:not(.logo-item):hover {
      background: rgba(166, 124, 82, 0.8);
      border-color: rgba(255, 255, 255, 0.4);
      transform: translateX(4px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    }

    .sidebar-item:not(.logo-item).active {
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      border-color: rgba(255, 255, 255, 0.5);
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2);
    }

    .sidebar-item span {
      display: block;
    }

    .content-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }

    .topbar {
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      height: 70px;
      border-radius: 0 30px 0 0;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      flex-shrink: 0;
    }

    .topbar-content {
      height: 100%;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .topbar-title {
      font-size: 20px;
      font-weight: 600;
      color: white;
      margin: 0;
    }

    .topbar-actions {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .logout-btn {
      padding: 8px 16px;
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }

    .logout-btn:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .content-area {
      flex: 1;
      background: #FAF8F3;
      border-radius: 0 0 30px 0;
      padding: 2rem;
      overflow-y: auto;
      overflow-x: hidden;
      min-height: 0;
      max-height: 100%;
      position: relative;
    }

    .content-area::-webkit-scrollbar {
      width: 6px;
    }

    .content-area::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }

    .content-area::-webkit-scrollbar-thumb {
      background: #8B5A3C;
      border-radius: 10px;
    }

    .content-area::-webkit-scrollbar-thumb:hover {
      background: #A67C52;
    }

    .content-area {
      scrollbar-width: thin;
      scrollbar-color: #8B5A3C #f1f1f1;
    }

    @media (max-width: 768px) {
      .main-layout-container {
        padding: 10px;
        height: 100vh;
        max-height: 100vh;
      }

      .main-content-wrapper {
        flex-direction: column;
        border-radius: 16px;
        height: 100%;
        overflow: hidden;
      }

      .sidebar {
        width: 100%;
        border-radius: 16px 16px 0 0;
        flex-direction: row;
        overflow-x: auto;
        overflow-y: hidden;
        height: auto;
        max-height: 120px;
      }

      .sidebar-content {
        flex-direction: row;
        padding: 0.75rem;
        gap: 0.5rem;
        min-width: fit-content;
      }

      .logo-container {
        width: 50px;
        height: 50px;
        margin-bottom: 0;
        margin-right: 0.5rem;
        flex-shrink: 0;
      }

      .sidebar-item {
        white-space: nowrap;
        min-width: 100px;
        padding: 10px 12px;
        font-size: 13px;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .sidebar-item.logo-item {
        margin-bottom: 0;
        min-width: 110px;
      }

      .sidebar-item span {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .topbar {
        border-radius: 0;
        height: 60px;
      }

      .topbar-content {
        padding: 0 1rem;
      }

      .topbar-title {
        font-size: 18px;
      }

      .logout-btn {
        padding: 6px 12px;
        font-size: 12px;
      }

      .content-area {
        border-radius: 0 0 16px 16px;
        padding: 1rem;
        overflow-y: auto;
        overflow-x: hidden;
        -webkit-overflow-scrolling: touch;
        height: calc(100vh - 200px);
        max-height: calc(100vh - 200px);
      }
    }

    @media (max-width: 480px) {
      .main-layout-container {
        padding: 5px;
      }

      .main-content-wrapper {
        border-radius: 12px;
      }

      .sidebar {
        border-radius: 12px 12px 0 0;
        max-height: 100px;
      }

      .sidebar-content {
        padding: 0.5rem;
        gap: 0.4rem;
      }

      .logo-container {
        width: 40px;
        height: 40px;
      }

      .sidebar-item {
        min-width: 100px;
        padding: 8px 10px;
        font-size: 12px;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .sidebar-item.logo-item {
        min-width: 105px;
      }

      .sidebar-item span {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .topbar {
        height: 55px;
      }

      .topbar-content {
        padding: 0 0.75rem;
      }

      .topbar-title {
        font-size: 16px;
      }

      .content-area {
        padding: 0.75rem;
        border-radius: 0 0 12px 12px;
        overflow-y: auto;
        overflow-x: hidden;
        -webkit-overflow-scrolling: touch;
        height: calc(100vh - 160px);
        max-height: calc(100vh - 160px);
      }
    }
  `]
})
export class MainLayoutComponent implements OnInit {
  currentPageTitle = signal('Dashboard');

  menuItems: Array<{ route: string; label: string; exact?: boolean; badge?: boolean }> = [
    { route: '/dashboard', label: 'Dashboard', exact: true },
    { route: '/inbox', label: 'Inbox', badge: true },
    { route: '/contacts', label: 'Contacts' },
    { route: '/templates', label: 'Templates' },
    { route: '/broadcasts', label: 'Broadcasts' },
    { route: '/automations', label: 'Automations' },
    { route: '/analytics', label: 'Analytics' },
    { route: '/settings', label: 'Settings' },
    { route: '/integrations', label: 'Integrations' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Set up router event subscription for page title updates
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updatePageTitle();
      });
  }

  logout(): void {
    this.authService.logout();
  }

  private updatePageTitle(): void {
    const route = this.router.url.split('?')[0];
    const item = this.menuItems.find(m => route.startsWith(m.route));
    if (item) {
      this.currentPageTitle.set(item.label);
    }
  }
}

