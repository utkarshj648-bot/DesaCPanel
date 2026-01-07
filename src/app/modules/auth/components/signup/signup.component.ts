import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <h1 class="auth-logo">OsherVest</h1>
          <div class="auth-tabs">
            <a routerLink="/auth/login" class="tab">Login</a>
            <a routerLink="/auth/signup" class="tab active">Sign Up</a>
          </div>
        </div>

        <form (ngSubmit)="onSubmit()" class="auth-form">
          <div class="form-group">
            <label for="name">Full Name</label>
            <div class="input-wrapper">
              <span class="input-icon">👤</span>
              <input
                id="name"
                type="text"
                [(ngModel)]="name"
                name="name"
                placeholder="Enter your full name"
                required
                [disabled]="isLoading()"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <div class="input-wrapper">
              <span class="input-icon">📧</span>
              <input
                id="email"
                type="email"
                [(ngModel)]="email"
                name="email"
                placeholder="Enter your email"
                required
                [disabled]="isLoading()"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <div class="input-wrapper">
              <span class="input-icon">🔒</span>
              <input
                id="password"
                [type]="showPassword() ? 'text' : 'password'"
                [(ngModel)]="password"
                name="password"
                placeholder="Create a password"
                required
                [disabled]="isLoading()"
              />
              <button
                type="button"
                class="password-toggle"
                (click)="togglePassword()"
                [disabled]="isLoading()"
              >
                {{ showPassword() ? '👁️' : '👁️‍🗨️' }}
              </button>
            </div>
          </div>

          <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <div class="input-wrapper">
              <span class="input-icon">🔒</span>
              <input
                id="confirmPassword"
                [type]="showPassword() ? 'text' : 'password'"
                [(ngModel)]="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                required
                [disabled]="isLoading()"
              />
            </div>
          </div>

          <button
            type="submit"
            class="btn btn-primary btn-block"
            [disabled]="isLoading()"
          >
            <span *ngIf="!isLoading()">SIGN UP</span>
            <span *ngIf="isLoading()">Creating account...</span>
          </button>

          <div *ngIf="error()" class="error-message">
            {{ error() }}
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-secondary);
      padding: var(--space-6);
      position: relative;
      overflow: hidden;
    }

    .auth-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
      pointer-events: none;
    }

    .auth-card {
      background: var(--bg-card-dark);
      border: none;
      border-radius: var(--radius-3xl);
      padding: var(--space-10);
      width: 100%;
      max-width: 450px;
      box-shadow: var(--shadow-floating);
      position: relative;
      z-index: 1;
      animation: slideUp var(--transition-smooth);
      color: var(--text-on-dark);
    }

    .auth-header {
      margin-bottom: var(--space-8);
    }

    .auth-logo {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: var(--font-extrabold);
      color: var(--text-on-dark);
      margin-bottom: var(--space-6);
      text-align: center;
      border-bottom: 2px solid rgba(255, 255, 255, 0.2);
      padding-bottom: var(--space-4);
    }

    .auth-tabs {
      display: flex;
      gap: var(--space-6);
      justify-content: center;
    }

    .tab {
      padding: var(--space-2) var(--space-4);
      text-decoration: none;
      color: var(--text-muted);
      font-weight: var(--font-medium);
      font-size: var(--text-base);
      border-bottom: 3px solid transparent;
      transition: all var(--transition-base);
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -3px;
        left: 0;
        right: 0;
        height: 3px;
        background: var(--accent-primary);
        transform: scaleX(0);
        transition: transform var(--transition-base);
      }
    }

    .tab:hover {
      color: var(--accent-primary);
    }

    .tab.active {
      color: var(--text-on-dark);
      font-weight: var(--font-semibold);
      background: var(--bg-button-active);
      border-radius: var(--radius-lg);
      
      &::after {
        display: none;
      }
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: var(--space-5);
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .form-group label {
      font-weight: var(--font-medium);
      color: var(--text-on-dark);
      font-size: var(--text-sm);
    }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-icon {
      position: absolute;
      left: var(--space-4);
      font-size: var(--text-lg);
      z-index: 1;
      color: var(--text-on-dark);
      opacity: 0.8;
    }

    .input-wrapper input {
      width: 100%;
      padding: var(--space-4) var(--space-4) var(--space-4) var(--space-12);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: var(--radius-xl);
      font-size: var(--text-base);
      font-family: var(--font-primary);
      color: var(--text-on-dark);
      background: rgba(255, 255, 255, 0.1);
      transition: all var(--transition-base);
    }

    .input-wrapper input:focus {
      outline: none;
      border-color: var(--accent-primary);
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.2);
      background: rgba(255, 255, 255, 0.15);
    }

    .input-wrapper input:disabled {
      background: rgba(255, 255, 255, 0.05);
      cursor: not-allowed;
      opacity: 0.6;
    }

    .password-toggle {
      position: absolute;
      right: var(--space-4);
      background: none;
      border: none;
      cursor: pointer;
      font-size: var(--text-lg);
      padding: 0;
      z-index: 1;
      color: var(--text-on-dark);
      opacity: 0.8;
      transition: all var(--transition-fast);
      
      &:hover {
        opacity: 1;
        transform: scale(1.1);
      }
    }

    .btn-block {
      width: 100%;
      padding: var(--space-4);
      font-size: var(--text-lg);
      font-weight: var(--font-semibold);
      margin-top: var(--space-2);
    }

    .error-message {
      padding: var(--space-3);
      background: var(--error-light);
      color: var(--error);
      border-radius: var(--radius-lg);
      font-size: var(--text-sm);
      text-align: center;
      border: 1px solid var(--error);
    }
  `]
})
export class SignupComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  showPassword = signal(false);
  isLoading = signal(false);
  error = signal('');

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  togglePassword(): void {
    this.showPassword.set(!this.showPassword());
  }

  onSubmit(): void {
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.error.set('Please fill in all fields');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error.set('Passwords do not match');
      return;
    }

    this.isLoading.set(true);
    this.error.set('');

    // Mock signup - in real app, call signup API
    setTimeout(() => {
      this.authService.login(this.email, this.password).subscribe({
        next: () => {
          this.router.navigate(['']);
        },
        error: (err) => {
          this.error.set(err.message || 'Signup failed. Please try again.');
          this.isLoading.set(false);
        }
      });
    }, 1000);
  }
}

