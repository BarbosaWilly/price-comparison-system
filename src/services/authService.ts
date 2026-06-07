import { apiClient, ApiResponse, unwrap } from './apiClient';
import { storage } from '../utils/storage';
import { User } from '../types';

/** Back-end wire format for the login / register endpoints. */
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * Real authentication service that talks to AuthService through the
 * API gateway. Replaces the old mock that just dispatched a fake
 * `loginSuccess` after a setTimeout.
 */
export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
      '/api/auth/login',
      credentials
    );
    const payload = unwrap(data);
    storage.setToken(payload.token);
    storage.setUser(payload.user);
    return payload;
  },

  async register(payload: RegisterRequest): Promise<LoginResponse> {
    const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
      '/api/auth/register',
      payload
    );
    const result = unwrap(data);
    storage.setToken(result.token);
    storage.setUser(result.user);
    return result;
  },

  async me(): Promise<User> {
    const { data } = await apiClient.get<ApiResponse<User>>('/api/auth/me');
    return unwrap(data);
  },

  logout(): void {
    storage.clearAuth();
  },

  getStoredToken(): string | null {
    return storage.getToken();
  },

  getStoredUser(): User | null {
    return storage.getUser();
  },
};

export const login = authService.login;
export const register = authService.register;
export const me = authService.me;
export const logout = authService.logout;
