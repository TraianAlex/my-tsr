import { env as deployedEnv } from 'cloudflare:workers';

export type SecretName =
  | 'REACT_APP_GOOGLE_GEOCODING_API_KEY'
  | 'REACT_APP_SPREADSHEET_ID'
  | 'REACT_APP_SHEET_ID'
  | 'REACT_APP_GOOGLE_CLIENT_EMAIL'
  | 'REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY';

const localEnv: Record<SecretName, string | undefined> = {
  REACT_APP_GOOGLE_GEOCODING_API_KEY:
    process.env.REACT_APP_GOOGLE_GEOCODING_API_KEY,
  REACT_APP_SPREADSHEET_ID: process.env.REACT_APP_SPREADSHEET_ID,
  REACT_APP_SHEET_ID: process.env.REACT_APP_SHEET_ID,
  REACT_APP_GOOGLE_CLIENT_EMAIL: process.env.REACT_APP_GOOGLE_CLIENT_EMAIL,
  REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY:
    process.env.REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY,
};

/**
 * Local CRA reads `.env` through `process.env`.
 * A deployed Worker reads only `env.<secret>` and does not fall back.
 */
export function secret(name: SecretName): string | undefined {
  if (process.env.NODE_ENV !== 'production') {
    return localEnv[name];
  }
  return deployedEnv[name];
}
