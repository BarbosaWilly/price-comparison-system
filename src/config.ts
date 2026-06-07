/**
 * Runtime configuration for the React front-end.
 *
 * `VITE_API_URL` is the only thing you usually need to override. The
 * defaults assume the .NET API gateway is running on http://localhost:5000
 * (matches the docker-compose.yml in SupermarketAPI).
 */
const env = import.meta.env;

export const config = {
  apiBaseUrl: (env.VITE_API_URL as string | undefined) || 'http://localhost:5000',
  apiTimeoutMs: Number(env.VITE_API_TIMEOUT_MS ?? 30_000),
  enableMocks: (env.VITE_ENABLE_MOCKS as string | undefined) === 'true',
  appName: 'PriceScout',
  version: '1.0.0',
} as const;

export type AppConfig = typeof config;
