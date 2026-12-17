export type SecretName =
  | 'REACT_APP_GOOGLE_GEOCODING_API_KEY'
  | 'REACT_APP_SPREADSHEET_ID'
  | 'REACT_APP_SHEET_ID'
  | 'REACT_APP_GOOGLE_CLIENT_EMAIL'
  | 'REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY';

declare global {
  interface Env {
    REACT_APP_GOOGLE_GEOCODING_API_KEY: string;
    REACT_APP_SPREADSHEET_ID: string;
    REACT_APP_SHEET_ID: string;
    REACT_APP_GOOGLE_CLIENT_EMAIL: string;
    REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY: string;
  }
}
/**
 * Each property is read directly so the build can inline it.
 * Locally those values come from `.env`.
 * On Cloudflare they come from the build variables of the same name.
 */
const envProd = (env: Env): Record<SecretName, string | undefined> => ({
  REACT_APP_GOOGLE_GEOCODING_API_KEY: env.REACT_APP_GOOGLE_GEOCODING_API_KEY,
  REACT_APP_SPREADSHEET_ID: env.REACT_APP_SPREADSHEET_ID,
  REACT_APP_SHEET_ID: env.REACT_APP_SHEET_ID,
  REACT_APP_GOOGLE_CLIENT_EMAIL: env.REACT_APP_GOOGLE_CLIENT_EMAIL,
  REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY:
    env.REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY,
});

const localEnv: Record<SecretName, string | undefined> = {
  REACT_APP_GOOGLE_GEOCODING_API_KEY:
    process.env.REACT_APP_GOOGLE_GEOCODING_API_KEY,
  REACT_APP_SPREADSHEET_ID: process.env.REACT_APP_SPREADSHEET_ID,
  REACT_APP_SHEET_ID: process.env.REACT_APP_SHEET_ID,
  REACT_APP_GOOGLE_CLIENT_EMAIL: process.env.REACT_APP_GOOGLE_CLIENT_EMAIL,
  REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY:
    process.env.REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY,
};

export function secret(name: SecretName, env: Env = process.env as unknown as Env): string | undefined {
  if (process.env.NODE_ENV === 'production') {
    return envProd(env)[name];
  }
  return localEnv[name];
}
