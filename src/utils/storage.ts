/**
 * Tiny localStorage helper for the JWT + cached user.
 *
 * We keep things in `localStorage` (not sessionStorage) so the user stays
 * logged in across reloads. A real production app would move this to
 * HttpOnly cookies — for a demo this is good enough and the whole point
 * of the integration is to keep the back-end's JWT auth intact.
 */

import { User } from '../types';

const TOKEN_KEY = 'ps_token';
const USER_KEY = 'ps_user';

export const storage = {
  getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  setToken(token: string): void {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      /* ignore */
    }
  },
  getUser(): User | null {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  },
  setUser(user: User): void {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {
      /* ignore */
    }
  },
  clearAuth(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {
      /* ignore */
    }
  },
};
