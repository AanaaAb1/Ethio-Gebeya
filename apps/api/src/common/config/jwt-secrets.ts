const DEVELOPMENT_ACCESS_SECRET = 'ethio-gebeya-development-access-secret-only';
const DEVELOPMENT_REFRESH_SECRET = 'ethio-gebeya-development-refresh-secret-only';

function getSecret(value: string | undefined, name: string, developmentSecret: string): string {
  const isPlaceholder = !value || value.length < 32 || /placeholder|replace-with|change-me/i.test(value);
  if (!isPlaceholder) return value;
  if (process.env.NODE_ENV === 'production') {
    throw new Error(`${name} must be configured with a random secret of at least 32 characters`);
  }
  return developmentSecret;
}

export function getAccessTokenSecret(value = process.env.JWT_SECRET): string {
  return getSecret(value, 'JWT_SECRET', DEVELOPMENT_ACCESS_SECRET);
}

export function getRefreshTokenSecret(value = process.env.JWT_REFRESH_SECRET): string {
  return getSecret(value, 'JWT_REFRESH_SECRET', DEVELOPMENT_REFRESH_SECRET);
}
