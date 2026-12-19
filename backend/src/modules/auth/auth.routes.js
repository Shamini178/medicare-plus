import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { login, register } from './auth.controller.js';
import { revokeToken } from './revoked-tokens.js';
import User from './user.model.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, async (request, response) => {
  const user = await User.findById(request.auth.sub);
  if (!user) {
    return response.status(404).json({ message: 'User not found.' });
  }
  return response.json({ user: { id: user._id, name: user.name, email: user.email } });
});
router.post('/logout', requireAuth, (request, response) => {
  revokeToken(request.auth.jti);
  response.json({ message: 'Logout successful.' });
});

export default router;
