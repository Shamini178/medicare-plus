const revokedTokens = new Set();

export function revokeToken(jti) {
  if (jti) revokedTokens.add(jti);
}

export function isTokenRevoked(jti) {
  return Boolean(jti && revokedTokens.has(jti));
}
