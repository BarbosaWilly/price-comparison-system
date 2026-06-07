import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { config } from '../config';
import { storage } from '../utils/storage';

/**
 * Generic `ApiResponse<T>` shape returned by every .NET endpoint.
 * The backend wraps payloads in this record so we can branch on `success`.
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T | null;
}

/**
 * Thrown when the backend returns a non-2xx response or `{ success: false }`.
 * Carries the HTTP status + the human-readable message so the UI can show it.
 */
export class ApiError extends Error {
  public readonly status: number;
  public readonly details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

/**
 * Strip a successful `ApiResponse<T>` into its `T` payload or throw.
 * Use this in service functions right after `await client.get(...)`.
 */
export function unwrap<T>(response: ApiResponse<T> | undefined | null): T {
  if (!response) {
    throw new ApiError('Empty response from server', 500);
  }
  if (!response.success) {
    throw new ApiError(response.message || 'Request failed', 200, response);
  }
  if (response.data === null || response.data === undefined) {
    throw new ApiError('Response payload is empty', 200, response);
  }
  return response.data;
}

/**
 * Single shared axios instance. Interceptors inject the JWT bearer token
 * (if any) and translate non-2xx responses into `ApiError`.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: config.apiTimeoutMs,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((requestConfig: InternalAxiosRequestConfig) => {
  const token = storage.getToken();
  if (token) {
    requestConfig.headers.set('Authorization', `Bearer ${token}`);
  }
  return requestConfig;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // 401 means the token is bad/expired — purge it so the next request is clean.
    if (error.response?.status === 401) {
      storage.clearAuth();
    }

    const data = error.response?.data as
      | { message?: string; Message?: string; errors?: unknown }
      | undefined;
    const message =
      data?.message ||
      data?.Message ||
      error.message ||
      'Network error — please check the API server.';
    const apiError = new ApiError(message, error.response?.status ?? 0, error.response?.data);
    return Promise.reject(apiError);
  }
);

export default apiClient;
