/**
 * Browser builds have no Worker bindings.
 * Deployed Workers resolve `cloudflare:workers` itself, so this file is not used there.
 */
export const env: {
  REACT_APP_GOOGLE_GEOCODING_API_KEY?: string;
  REACT_APP_SPREADSHEET_ID?: string;
  REACT_APP_SHEET_ID?: string;
  REACT_APP_GOOGLE_CLIENT_EMAIL?: string;
  REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY?: string;
} = {};
