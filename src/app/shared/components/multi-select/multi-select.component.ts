import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface SelectOption {
  value: any;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-multi-select',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="multi-select" [class.open]="isOpen()">
      <div class="select-trigger" (click)="toggle()">
        <span class="selected-count" *ngIf="selectedValues().length > 0">
          {{ selectedValues().length }} selected
        </span>
        <span class="placeholder" *ngIf="selectedValues().length === 0">
          {{ placeholder }}
        </span>
        <span class="arrow">▼</span>
      </div>
      <div class="dropdown" *ngIf="isOpen()">
        <div class="search-box" *ngIf="searchable">
          <input
            type="text"
            [value]="searchTerm"
            (input)="onSearchInput($event)"
            placeholder="Search..."
            class="search-input"
          />
        </div>
        <div class="options-list">
          <label
            *ngFor="let option of filteredOptions()"
            class="option"
            [class.disabled]="option.disabled"
          >
            <input
              type="checkbox"
              [checked]="isSelected(option.value)"
              (change)="toggleOption(option.value)"
              [disabled]="option.disabled"
            />
            <span>{{ option.label }}</span>
          </label>
          <div class="no-results" *ngIf="filteredOptions().length === 0">
            No options found
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .multi-select {
      position: relative;
      width: 100%;
    }

    .select-trigger {
      padding: 10px 12px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      background: white;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      min-height: 40px;
    }

    .select-trigger:hover {
      border-color: var(--primary-500);
    }

    .placeholder {
      color: var(--gray-500);
    }

    .selected-count {
      color: var(--text-primary);
      font-weight: 500;
    }

    .arrow {
      color: var(--gray-500);
      font-size: 12px;
      transition: transform 0.2s;
    }

    .multi-select.open .arrow {
      transform: rotate(180deg);
    }

    .dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      background: white;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      z-index: 100;
      max-height: 300px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .search-box {
      padding: 8px;
      border-bottom: 1px solid var(--border-color);
    }

    .search-input {
      width: 100%;
      padding: 8px;
      border: 1px solid var(--border-color);
      border-radius: 6px;
    }

    .options-list {
      overflow-y: auto;
      padding: 4px;
    }

    .option {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      cursor: pointer;
      border-radius: 6px;
      transition: background-color 0.2s;
    }

    .option:hover:not(.disabled) {
      background: var(--gray-50);
    }

    .option.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .no-results {
      padding: 16px;
      text-align: center;
      color: var(--gray-500);
    }
  `]
})
export class MultiSelectComponent {
  @Input() options: SelectOption[] = [];
  @Input() placeholder = 'Select options';
  @Input() searchable = false;
  @Input() values: any[] = [];

  @Output() valuesChange = new EventEmitter<any[]>();

  isOpen = signal(false);
  searchTerm = '';
  selectedValues = signal<any[]>([]);
  private _searchTrigger = signal(0);

  filteredOptions = computed(() => {
    // Trigger recomputation when search changes
    this._searchTrigger();
    const term = this.searchTerm.toLowerCase();
    if (!term) return this.options;
    return this.options.filter(opt =>
      opt.label.toLowerCase().includes(term)
    );
  });

  toggle(): void {
    this.isOpen.set(!this.isOpen());
  }

  toggleOption(value: any): void {
    const current = [...this.selectedValues()];
    const index = current.indexOf(value);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(value);
    }
    this.selectedValues.set(current);
    this.valuesChange.emit(current);
  }

  isSelected(value: any): boolean {
    return this.selectedValues().includes(value);
  }

  onSearchInput(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this._searchTrigger.set(this._searchTrigger() + 1);
  }

  onSearch(): void {
    // Search is handled by computed
  }
}

