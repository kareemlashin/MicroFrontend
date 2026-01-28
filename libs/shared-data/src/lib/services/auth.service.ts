import { Injectable, signal, computed } from '@angular/core';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSignal = signal<User | null>(null);
  private loadingSignal = signal(false);

  // Computed signals
  readonly user = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.userSignal());
  readonly isLoading = this.loadingSignal.asReadonly();

  login(email: string, password: string): Promise<User> {
    this.loadingSignal.set(true);

    return new Promise((resolve, reject) => {
      // Simulate API call
      setTimeout(() => {
        if (email && password) {
          const user: User = {
            id: '1',
            email,
            name: email.split('@')[0],
          };
          this.userSignal.set(user);
          localStorage.setItem('user', JSON.stringify(user));
          this.loadingSignal.set(false);
          resolve(user);
        } else {
          this.loadingSignal.set(false);
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  }

  logout(): void {
    this.userSignal.set(null);
    localStorage.removeItem('user');
  }

  checkAuth(): void {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        this.userSignal.set(JSON.parse(stored));
      } catch {
        this.logout();
      }
    }
  }
}
