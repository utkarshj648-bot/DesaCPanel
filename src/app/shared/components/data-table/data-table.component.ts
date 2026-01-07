import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  render?: (value: any, row: any) => string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="data-table-container">
      <div class="table-header" *ngIf="showHeader">
        <div class="table-actions">
          <slot name="actions"></slot>
        </div>
        <div class="table-search" *ngIf="searchable">
          <input
            type="text"
            [value]="searchTerm"
            (input)="onSearchInput($event)"
            placeholder="Search..."
            class="search-input"
          />
        </div>
      </div>

      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th *ngIf="selectable" class="checkbox-col">
                <input
                  type="checkbox"
                  [checked]="allSelected()"
                  (change)="toggleSelectAll($event)"
                />
              </th>
              <th
                *ngFor="let col of columns"
                [style.width]="col.width"
                [class.sortable]="col.sortable"
                (click)="col.sortable && sort(col.key)"
              >
                {{ col.label }}
                <span *ngIf="col.sortable && sortKey() === col.key" class="sort-icon">
                  {{ sortDirection() === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              *ngFor="let row of paginatedData(); trackBy: trackByFn; let i = index"
              [class.selected]="isSelected(row)"
              [class.even]="i % 2 === 0"
              (click)="onRowClick(row)"
            >
              <td *ngIf="selectable" class="checkbox-col">
                <input
                  type="checkbox"
                  [checked]="isSelected(row)"
                  (change)="toggleSelect(row)"
                  (click)="$event.stopPropagation()"
                />
              </td>
              <td *ngFor="let col of columns">
                <ng-container *ngIf="!col.render">{{ getValue(row, col.key) }}</ng-container>
                <span *ngIf="col.render" [innerHTML]="col.render(getValue(row, col.key), row)"></span>
              </td>
            </tr>
            <tr *ngIf="paginatedData().length === 0">
              <td [attr.colspan]="columns.length + (selectable ? 1 : 0)" class="empty-state">
                <div class="empty-content">
                  <div class="empty-icon">📋</div>
                  <p>No data available</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="table-footer" *ngIf="paginated">
        <div class="pagination-info">
          Showing {{ (currentPage() - 1) * pageSize + 1 }} to
          {{ Math.min(currentPage() * pageSize, filteredData().length) }} of
          {{ filteredData().length }} entries
        </div>
        <div class="pagination-controls">
          <button
            [disabled]="currentPage() === 1"
            (click)="goToPage(currentPage() - 1)"
            class="btn btn-outline"
            [class.disabled]="currentPage() === 1"
          >
            Previous
          </button>
          <span class="page-info">Page {{ currentPage() }} of {{ totalPages() }}</span>
          <button
            [disabled]="currentPage() === totalPages()"
            (click)="goToPage(currentPage() + 1)"
            class="btn btn-outline"
            [class.disabled]="currentPage() === totalPages()"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .data-table-container {
      background: #FFFFFF;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
      border: 1px solid rgba(58, 31, 15, 0.08);
      animation: fadeIn 0.3s ease-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(4px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .table-header {
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(58, 31, 15, 0.08);
      background: #FFFFFF;
    }

    .search-input {
      padding: 8px 12px;
      border: 2px solid rgba(58, 31, 15, 0.12);
      border-radius: 8px;
      font-size: 14px;
      font-family: inherit;
      color: #3A1F0F;
      background: #FFFFFF;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .search-input:focus {
      outline: none;
      border-color: #FF6B35;
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
    }

    .table-wrapper {
      overflow-x: auto;
      background: #FFFFFF;
    }

    .table-wrapper::-webkit-scrollbar {
      height: 8px;
    }

    .table-wrapper::-webkit-scrollbar-track {
      background: rgba(58, 31, 15, 0.05);
    }

    .table-wrapper::-webkit-scrollbar-thumb {
      background: rgba(58, 31, 15, 0.2);
      border-radius: 4px;
    }

    .table-wrapper::-webkit-scrollbar-thumb:hover {
      background: rgba(58, 31, 15, 0.3);
    }

    .data-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
    }

    .data-table th {
      background: linear-gradient(180deg, #FFF9F5 0%, #FFFFFF 100%);
      padding: 14px 20px;
      text-align: left;
      font-weight: 600;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #845236;
      border-bottom: 2px solid rgba(58, 31, 15, 0.1);
      font-family: inherit;
      position: sticky;
      top: 0;
      z-index: 10;
      white-space: nowrap;
    }

    .data-table th.sortable {
      cursor: pointer;
      user-select: none;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
    }
    
    .data-table th.sortable:hover {
      background: linear-gradient(180deg, rgba(255, 107, 53, 0.08) 0%, rgba(255, 107, 53, 0.05) 100%);
      color: #FF6B35;
      transform: translateY(-1px);
    }

    .data-table th.sortable:active {
      transform: translateY(0);
    }

    .sort-icon {
      margin-left: 6px;
      color: #FF6B35;
      font-size: 14px;
      display: inline-block;
      transition: transform 200ms ease;
    }

    .data-table td {
      padding: 16px 20px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.06);
      color: #3A1F0F;
      font-size: 14px;
      vertical-align: middle;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      background: #FFFFFF;
    }

    .data-table tbody tr {
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      background: #FFFFFF;
      cursor: pointer;
      position: relative;
    }

    .data-table tbody tr.even {
      background: rgba(255, 249, 245, 0.5);
    }
    
    .data-table tbody tr:hover {
      background: linear-gradient(90deg, rgba(255, 107, 53, 0.08) 0%, rgba(255, 140, 66, 0.05) 100%);
      transform: translateX(2px);
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.15);
      border-left: 3px solid #FF6B35;
    }
    
    .data-table tbody tr:hover td {
      border-bottom-color: rgba(255, 107, 53, 0.2);
    }
    
    .data-table tbody tr.selected {
      background: linear-gradient(90deg, rgba(255, 107, 53, 0.12) 0%, rgba(255, 140, 66, 0.08) 100%);
      border-left: 3px solid #FF6B35;
      box-shadow: inset 0 0 0 1px rgba(255, 107, 53, 0.2);
    }

    .data-table tbody tr.selected td {
      border-bottom-color: rgba(255, 107, 53, 0.15);
    }
    
    .data-table tbody tr:last-child td {
      border-bottom: none;
    }

    .checkbox-col {
      width: 50px;
      text-align: center;
      padding: 16px 12px !important;
    }

    .checkbox-col input[type="checkbox"] {
      width: 18px;
      height: 18px;
      cursor: pointer;
      accent-color: #FF6B35;
      transition: all 200ms ease;
    }

    .checkbox-col input[type="checkbox"]:hover {
      transform: scale(1.1);
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
    }

    .empty-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .empty-icon {
      font-size: 48px;
      opacity: 0.5;
    }

    .empty-content p {
      color: #845236;
      font-size: 14px;
      margin: 0;
    }

    .table-footer {
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid rgba(58, 31, 15, 0.08);
      background: #FFF9F5;
    }

    .pagination-info {
      font-size: 14px;
      color: #845236;
      font-weight: 500;
    }

    .pagination-controls {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .page-info {
      font-size: 14px;
      color: #3A1F0F;
      font-weight: 500;
      padding: 0 8px;
    }

    .btn {
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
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

    .btn-outline:hover:not(.disabled) {
      background: rgba(255, 107, 53, 0.05);
      transform: translateY(-1px);
      box-shadow: 0 2px 6px rgba(255, 107, 53, 0.2);
    }

    .btn-outline:active:not(.disabled) {
      transform: translateY(0);
    }

    .btn-outline.disabled {
      opacity: 0.4;
      cursor: not-allowed;
      border-color: rgba(58, 31, 15, 0.2);
      color: rgba(58, 31, 15, 0.4);
    }
    
    .tag-badge {
      display: inline-block;
      padding: 4px 10px;
      background: linear-gradient(135deg, rgba(255, 107, 53, 0.15) 0%, rgba(255, 140, 66, 0.1) 100%);
      color: #FF6B35;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
      margin-right: 6px;
      border: 1px solid rgba(255, 107, 53, 0.2);
      transition: all 200ms ease;
    }

    .tag-badge:hover {
      background: linear-gradient(135deg, rgba(255, 107, 53, 0.25) 0%, rgba(255, 140, 66, 0.15) 100%);
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(255, 107, 53, 0.2);
    }
  `]
})
export class DataTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() selectable = false;
  @Input() searchable = false;
  @Input() paginated = true;
  @Input() pageSize = 10;
  @Input() showHeader = true;
  @Input() trackByFn = (index: number, item: any) => item.id || index;

  @Output() rowClick = new EventEmitter<any>();
  @Output() selectionChange = new EventEmitter<any[]>();

  Math = Math;
  searchTerm = '';
  sortKey = signal<string>('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  currentPage = signal(1);
  selectedRows = signal<Set<any>>(new Set());
  private _searchTrigger = signal(0);

  filteredData = computed(() => {
    // Trigger recomputation when search changes
    this._searchTrigger();
    let result = [...this.data];
    const term = this.searchTerm.toLowerCase();

    if (term) {
      result = result.filter(row =>
        this.columns.some(col => {
          const value = this.getValue(row, col.key);
          return String(value).toLowerCase().includes(term);
        })
      );
    }

    const key = this.sortKey();
    if (key) {
      result.sort((a, b) => {
        const aVal = this.getValue(a, key);
        const bVal = this.getValue(b, key);
        const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        return this.sortDirection() === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  });

  totalPages = computed(() => Math.ceil(this.filteredData().length / this.pageSize));

  paginatedData = computed(() => {
    if (!this.paginated) return this.filteredData();
    const start = (this.currentPage() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredData().slice(start, end);
  });

  allSelected = computed(() => {
    const data = this.paginatedData();
    return data.length > 0 && data.every(row => this.selectedRows().has(row));
  });

  getValue(row: any, key: string): any {
    if (!key || !row) return '';
    const keys = key.split('.');
    let value = row;
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined || value === null) return '';
    }
    if (value instanceof Date) {
      return value.toLocaleDateString();
    }
    return value;
  }

  sort(key: string): void {
    if (this.sortKey() === key) {
      this.sortDirection.set(this.sortDirection() === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortKey.set(key);
      this.sortDirection.set('asc');
    }
    this.currentPage.set(1);
  }

  onSearchInput(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this._searchTrigger.set(this._searchTrigger() + 1);
    this.currentPage.set(1);
  }

  onSearch(): void {
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    this.currentPage.set(Math.max(1, Math.min(page, this.totalPages())));
  }

  toggleSelectAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    const data = this.paginatedData();
    const newSet = new Set(this.selectedRows());

    if (checked) {
      data.forEach(row => newSet.add(row));
    } else {
      data.forEach(row => newSet.delete(row));
    }

    this.selectedRows.set(newSet);
    this.selectionChange.emit(Array.from(newSet));
  }

  toggleSelect(row: any): void {
    const newSet = new Set(this.selectedRows());
    if (newSet.has(row)) {
      newSet.delete(row);
    } else {
      newSet.add(row);
    }
    this.selectedRows.set(newSet);
    this.selectionChange.emit(Array.from(newSet));
  }

  isSelected(row: any): boolean {
    return this.selectedRows().has(row);
  }

  onRowClick(row: any): void {
    this.rowClick.emit(row);
  }
}
