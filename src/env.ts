export type SecretName =
  | 'REACT_APP_GOOGLE_GEOCODING_API_KEY'
  | 'REACT_APP_SPREADSHEET_ID'
  | 'REACT_APP_SHEET_ID'
  | 'REACT_APP_GOOGLE_CLIENT_EMAIL'
  | 'REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY'
  | 'REACT_APP_CLOUDFLARE_WORKERS_URL';

/**
 * Each property is read directly so the build can inline it.
 * Locally those values come from `.env`.
 * On Cloudflare they come from the build variables of the same name.
 */
const env: Record<SecretName, string | undefined> = {
  REACT_APP_GOOGLE_GEOCODING_API_KEY:
    process.env.REACT_APP_GOOGLE_GEOCODING_API_KEY,
  REACT_APP_SPREADSHEET_ID: process.env.REACT_APP_SPREADSHEET_ID,
  REACT_APP_SHEET_ID: process.env.REACT_APP_SHEET_ID,
  REACT_APP_GOOGLE_CLIENT_EMAIL: process.env.REACT_APP_GOOGLE_CLIENT_EMAIL,
  REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY:
    process.env.REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY,
  REACT_APP_CLOUDFLARE_WORKERS_URL:
    process.env.REACT_APP_CLOUDFLARE_WORKERS_URL,
};

export function secret(name: SecretName): string | undefined {
  return env[name];
}
