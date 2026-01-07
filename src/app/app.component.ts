import { Component, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div [class.dark-mode]="isDarkMode()" class="app-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      transition: background-color 0.3s ease, color 0.3s ease;
    }
  `]
})
export class AppComponent {
  isDarkMode = computed(() => this.themeService.isDarkMode());

  constructor(private themeService: ThemeService) {}
}

