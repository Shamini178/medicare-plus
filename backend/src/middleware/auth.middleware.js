import jwt from 'jsonwebtoken';
import { isTokenRevoked } from '../modules/auth/revoked-tokens.js';

export function requireAuth(request, response, next) {
  const authorization = request.headers.authorization;
  if (!authorization?.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Authentication required.' });
  }

  try {
    const token = authorization.slice(7);
    request.auth = jwt.verify(token, process.env.JWT_SECRET);
    if (isTokenRevoked(request.auth.jti)) {
      return response.status(401).json({ message: 'Session has been logged out.' });
    }
    return next();
  } catch {
    return response.status(401).json({ message: 'Invalid or expired session.' });
  }
}
