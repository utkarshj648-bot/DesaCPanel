import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _currentUser = signal<User | null>(this.loadUser());
  private _isAuthenticated = signal<boolean>(!!this._currentUser());

  currentUser = computed(() => this._currentUser());
  isAuthenticated = computed(() => this._isAuthenticated());

  constructor(private router: Router) {}

  login(email: string, password: string): Observable<User> {
    // Mock authentication - replace with actual API call
    return of({
      id: '1',
      email,
      name: 'John Doe',
      role: 'admin',
      avatar: null,
      permissions: ['all']
    } as User).pipe(
      delay(1000),
      tap(user => {
        this._currentUser.set(user);
        this._isAuthenticated.set(true);
        this.saveUser(user);
      })
    );
  }

  logout(): void {
    this._currentUser.set(null);
    this._isAuthenticated.set(false);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/auth/login']);
  }

  private loadUser(): User | null {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }

  private saveUser(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }
}

