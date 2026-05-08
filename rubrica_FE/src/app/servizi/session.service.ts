// ===== File: servizi/session.service.ts =====
import { Injectable } from '@angular/core';
import { User } from '../modelli/user.model';

@Injectable({ providedIn: 'root' })
export class SessionService {

  getLoggedUser(): User | null {
    const raw = localStorage.getItem('utente');
    return raw ? JSON.parse(raw) as User : null;
  }

  setLoggedUser(user: User): void {
    localStorage.setItem('utente', JSON.stringify(user));
  }

  clearLoggedUser(): void {
    localStorage.removeItem('utente');
  }

}
