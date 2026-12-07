function stripTrailingSlash(url) {
  return url.replace(/\/+$/, '');
}

exports.getFrontendUrl = () => {
  const raw = process.env.FRONTEND_URL?.trim() || 'http://localhost:5173';
  return stripTrailingSlash(raw);
};

exports.getAllowedOrigins = () => {
  const origins = new Set(['http://localhost:5173', exports.getFrontendUrl()]);
  const extra = process.env.CORS_ORIGINS?.trim();
  if (extra) {
    for (const item of extra.split(',')) {
      const trimmed = item.trim();
      if (trimmed) origins.add(stripTrailingSlash(trimmed));
    }
  }
  return Array.from(origins);
};

exports.getJwtSecret = () => {
  const secret = process.env.JWT_SECRET?.trim();
  if (secret) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET environment variable is required in production');
  }
  return 'jwt-dev-secret';
};

exports.isProductionRequest = (req) => {
  if (process.env.NODE_ENV === 'production') return true;
  if (exports.getFrontendUrl().startsWith('https://')) return true;
  const proto = req?.headers?.['x-forwarded-proto'];
  return Boolean(req?.secure || proto === 'https');
};

exports.getAuthCookieOptions = (req) => {
  const secure = exports.isProductionRequest(req);
  return {
    path: '/',
    expires: new Date(Date.now() + 86400000),
    httpOnly: true,
    secure,
    sameSite: secure ? 'none' : 'lax',
  };
};
