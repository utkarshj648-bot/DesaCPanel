import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { DataTableComponent, TableColumn } from '../../../../shared/components/data-table/data-table.component';
import { TagComponent } from '../../../../shared/components/tag/tag.component';
import { AvatarComponent } from '../../../../shared/components/avatar/avatar.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { Contact } from '../../../../core/models/contact.model';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MainLayoutComponent,
    DataTableComponent,
    TagComponent,
    AvatarComponent,
    BadgeComponent
  ],
  template: `
    <app-main-layout>
      <div class="contacts-container">
        <div class="page-header">
          <div>
            <h1>Contacts</h1>
            <p>Manage your contact list and segments</p>
          </div>
          <div class="header-actions">
            <button class="btn btn-outline">Import CSV</button>
            <button class="btn btn-outline">Export</button>
            <button class="btn btn-primary">+ Add Contact</button>
          </div>
        </div>

        <div class="contacts-toolbar">
          <div class="toolbar-left">
            <div class="search-wrapper">
              <span class="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search contacts..."
                class="search-input"
                [(ngModel)]="searchTerm"
              />
            </div>
            <select class="filter-select" [(ngModel)]="selectedTag">
              <option value="">All Tags</option>
              <option *ngFor="let tag of availableTags()" [value]="tag">{{ tag }}</option>
            </select>
            <button class="btn-filter" [class.active]="showFilters()" (click)="toggleFilters()">
              Filters
            </button>
          </div>
          <div class="toolbar-right">
            <div class="selected-count" *ngIf="selectedCount() > 0">
              {{ selectedCount() }} selected
            </div>
            <button class="btn btn-outline" *ngIf="selectedCount() > 0">Bulk Actions</button>
          </div>
        </div>

        <div class="contacts-content">
          <div class="contacts-table-wrapper">
            <app-data-table
              [columns]="columns"
              [data]="filteredContacts()"
              [selectable]="true"
              [searchable]="false"
              [paginated]="true"
              [pageSize]="20"
            ></app-data-table>
          </div>

          <aside class="contacts-sidebar" *ngIf="selectedContact()">
            <div class="sidebar-header">
              <h3>Contact Details</h3>
              <button class="btn-icon" (click)="closeSidebar()">✕</button>
            </div>
            <div class="contact-profile">
              <app-avatar
                [name]="selectedContact()!.name"
                [avatarUrl]="selectedContact()!.avatar"
                size="xl"
              ></app-avatar>
              <h3>{{ selectedContact()!.name }}</h3>
              <p class="contact-phone">{{ selectedContact()!.phone }}</p>
              <p class="contact-email" *ngIf="selectedContact()!.email">{{ selectedContact()!.email }}</p>
            </div>
            <div class="contact-section">
              <h4>Tags</h4>
              <div class="tags-list">
                <app-tag
                  *ngFor="let tag of selectedContact()!.tags"
                  [label]="tag"
                  [removable]="true"
                ></app-tag>
                <button class="btn-add-tag">+ Add Tag</button>
              </div>
            </div>
            <div class="contact-section">
              <h4>Attributes</h4>
              <div class="attribute-list">
                <div class="attribute-item" *ngIf="selectedContact()!.city">
                  <span class="attr-label">City:</span>
                  <span class="attr-value">{{ selectedContact()!.city }}</span>
                </div>
                <div class="attribute-item" *ngIf="selectedContact()!.country">
                  <span class="attr-label">Country:</span>
                  <span class="attr-value">{{ selectedContact()!.country }}</span>
                </div>
                <div class="attribute-item">
                  <span class="attr-label">Created:</span>
                  <span class="attr-value">{{ formatDate(selectedContact()!.createdAt) }}</span>
                </div>
                <div class="attribute-item" *ngIf="selectedContact()!.lastContacted">
                  <span class="attr-label">Last Contacted:</span>
                  <span class="attr-value">{{ formatDate(selectedContact()!.lastContacted!) }}</span>
                </div>
              </div>
            </div>
            <div class="contact-actions">
              <button class="btn btn-primary">Send Message</button>
              <button class="btn btn-outline">Edit Contact</button>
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

    .contacts-container {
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

    .header-actions {
      display: flex;
      gap: 12px;
    }

    .contacts-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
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
      min-width: 140px;
    }

    .btn-filter {
      padding: 10px 16px;
      border: 2px solid rgba(58, 31, 15, 0.12);
      border-radius: 12px;
      background: #FFFFFF;
      color: #3A1F0F;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 200ms ease;
    }

    .btn-filter:hover {
      border-color: #FF6B35;
      background: rgba(255, 107, 53, 0.05);
    }

    .btn-filter.active {
      background: #FF6B35;
      color: #FFFFFF;
      border-color: #FF6B35;
    }

    .toolbar-right {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .selected-count {
      font-size: 14px;
      color: #845236;
      font-weight: 500;
    }

    .contacts-content {
      display: flex;
      gap: 24px;
    }

    .contacts-table-wrapper {
      flex: 1;
      background: transparent;
      border-radius: 0;
      padding: 0;
      box-shadow: none;
      border: none;
    }

    .contacts-sidebar {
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
      font-size: 18px;
      transition: all 200ms ease;
    }

    .btn-icon:hover {
      background: rgba(58, 31, 15, 0.08);
      color: #FF6B35;
    }

    .contact-profile {
      text-align: center;
      padding: 20px 0;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
      margin-bottom: 20px;
    }

    .contact-profile h3 {
      margin: 16px 0 4px 0;
      font-size: 20px;
      font-weight: 600;
      color: #3A1F0F;
    }

    .contact-phone {
      color: #845236;
      font-size: 14px;
      margin: 0;
      font-weight: 500;
    }

    .contact-email {
      color: #845236;
      font-size: 14px;
      margin: 4px 0 0 0;
    }

    .contact-section {
      margin-bottom: 20px;
    }

    .contact-section h4 {
      font-size: 14px;
      font-weight: 600;
      margin: 0 0 12px 0;
      text-transform: uppercase;
      color: #845236;
      letter-spacing: 0.5px;
    }

    .tags-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .btn-add-tag {
      padding: 6px 12px;
      border: 1px dashed rgba(58, 31, 15, 0.3);
      background: transparent;
      border-radius: 8px;
      cursor: pointer;
      font-size: 12px;
      color: #845236;
      transition: all 200ms ease;
    }

    .btn-add-tag:hover {
      border-color: #FF6B35;
      color: #FF6B35;
      background: rgba(255, 107, 53, 0.05);
    }

    .attribute-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .attribute-item {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid rgba(58, 31, 15, 0.05);
    }

    .attr-label {
      font-weight: 500;
      color: #845236;
      font-size: 14px;
    }

    .attr-value {
      color: #3A1F0F;
      font-weight: 500;
      font-size: 14px;
    }

    .contact-actions {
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
export class ContactsComponent {
  searchTerm = '';
  selectedTag = signal<string>('');
  showFilters = signal(false);
  selectedContact = signal<Contact | null>(null);
  selectedCount = signal(0);

  availableTags = computed(() => {
    const tags = new Set<string>();
    this.contacts().forEach(contact => {
      contact.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  });

  filteredContacts = computed(() => {
    let filtered = this.contacts();
    
    if (this.searchTerm) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(search) ||
        c.phone.includes(search) ||
        c.email?.toLowerCase().includes(search)
      );
    }
    
    if (this.selectedTag()) {
      filtered = filtered.filter(c => c.tags?.includes(this.selectedTag()!));
    }
    
    return filtered;
  });

  columns: TableColumn[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'tags',
      label: 'Tags',
      render: (value: string[]) => {
        if (!value || value.length === 0) return '';
        return value.map(tag => `<span class="tag-badge">${tag}</span>`).join(' ');
      }
    },
    { key: 'lastContacted', label: 'Last Contacted', sortable: true }
  ];

  contacts = signal<Contact[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      phone: '+1234567890',
      email: 'sarah@example.com',
      city: 'New York',
      country: 'USA',
      tags: ['vip', 'customer'],
      attributes: {},
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60000),
      lastContacted: new Date(Date.now() - 2 * 60 * 60000),
      customFields: {}
    },
    {
      id: '2',
      name: 'Michael Chen',
      phone: '+1234567891',
      email: 'michael@example.com',
      city: 'San Francisco',
      country: 'USA',
      tags: ['prospect'],
      attributes: {},
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60000),
      lastContacted: new Date(Date.now() - 5 * 24 * 60 * 60000),
      customFields: {}
    },
    {
      id: '3',
      name: 'Emily Davis',
      phone: '+1234567892',
      email: 'emily@example.com',
      city: 'Los Angeles',
      country: 'USA',
      tags: ['customer', 'premium'],
      attributes: {},
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60000),
      lastContacted: new Date(Date.now() - 1 * 24 * 60 * 60000),
      customFields: {}
    },
    {
      id: '4',
      name: 'David Wilson',
      phone: '+1234567893',
      email: 'david@example.com',
      city: 'Chicago',
      country: 'USA',
      tags: ['lead'],
      attributes: {},
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60000),
      customFields: {}
    },
    {
      id: '5',
      name: 'Lisa Anderson',
      phone: '+1234567894',
      email: 'lisa@example.com',
      city: 'Miami',
      country: 'USA',
      tags: ['vip', 'customer', 'premium'],
      attributes: {},
      createdAt: new Date(Date.now() - 45 * 24 * 60 * 60000),
      lastContacted: new Date(Date.now() - 3 * 60 * 60000),
      customFields: {}
    },
    {
      id: '6',
      name: 'Robert Taylor',
      phone: '+1234567895',
      email: 'robert@example.com',
      city: 'Seattle',
      country: 'USA',
      tags: ['customer'],
      attributes: {},
      createdAt: new Date(Date.now() - 12 * 24 * 60 * 60000),
      lastContacted: new Date(Date.now() - 6 * 24 * 60 * 60000),
      customFields: {}
    },
    {
      id: '7',
      name: 'Jennifer Martinez',
      phone: '+1234567896',
      email: 'jennifer@example.com',
      city: 'Boston',
      country: 'USA',
      tags: ['prospect', 'lead'],
      attributes: {},
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60000),
      customFields: {}
    },
    {
      id: '8',
      name: 'James Brown',
      phone: '+1234567897',
      email: 'james@example.com',
      city: 'Austin',
      country: 'USA',
      tags: ['vip'],
      attributes: {},
      createdAt: new Date(Date.now() - 25 * 24 * 60 * 60000),
      lastContacted: new Date(Date.now() - 4 * 24 * 60 * 60000),
      customFields: {}
    }
  ]);

  toggleFilters(): void {
    this.showFilters.set(!this.showFilters());
  }

  closeSidebar(): void {
    this.selectedContact.set(null);
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}
