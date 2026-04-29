import { Injectable, signal, computed } from '@angular/core';

export interface User {
  id: string;
  email: string;
  isB2B: boolean;
  companyName?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly _currentUser = signal<User | null>(null);

  readonly currentUser = computed(() => this._currentUser());
  readonly isAuthenticated = computed(() => !!this._currentUser());
  readonly isProUser = computed(() => this._currentUser()?.isB2B ?? false);

  constructor() {}

  loginSimulation(email: string, isB2B: boolean = false) {
    // Simulated login for hackathon demo
    this._currentUser.set({
      id: crypto.randomUUID(),
      email,
      isB2B,
      companyName: isB2B ? 'Nisab Enterprise' : undefined
    });
  }

  logout() {
    this._currentUser.set(null);
  }
}
