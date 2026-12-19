import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'authToken';

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isAdmin(): boolean {
    const token = this.getToken();

    if (token == null) {
      return false;
    }

    try {
      let base64 = token.split('.')[1];
      base64 = base64.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));

      if (payload.roles && payload.roles.indexOf('ADMIN') != -1) {
        return true;
      }
    } catch (e) {
      return false;
    }

    return false;
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
}
