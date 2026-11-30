const configuredApiUrl =
  process.env.EXPO_PUBLIC_API_URL?.trim() || 'http://localhost:5001/api';

export const API_BASE_URL = configuredApiUrl.replace(/\/+$/, '');

const API_ORIGIN = new URL(API_BASE_URL).origin;

export function resolveApiAssetUrl(path: string): string {
  return new URL(path, `${API_ORIGIN}/`).toString();
}
