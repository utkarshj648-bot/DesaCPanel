import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'app-theme';
  private _isDarkMode = signal<boolean>(this.loadTheme());

  isDarkMode = computed(() => this._isDarkMode());

  constructor() {
    this.applyTheme(this._isDarkMode());
  }

  toggleTheme(): void {
    const newValue = !this._isDarkMode();
    this._isDarkMode.set(newValue);
    this.saveTheme(newValue);
    this.applyTheme(newValue);
  }

  setTheme(isDark: boolean): void {
    this._isDarkMode.set(isDark);
    this.saveTheme(isDark);
    this.applyTheme(isDark);
  }

  private loadTheme(): boolean {
    const saved = localStorage.getItem(this.THEME_KEY);
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  private saveTheme(isDark: boolean): void {
    localStorage.setItem(this.THEME_KEY, isDark ? 'dark' : 'light');
  }

  private applyTheme(isDark: boolean): void {
    if (isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}

