import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { protectAuthRequests } from '../middleware/authProtection.js';
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
} from '../validators/authValidators.js';

const router = Router();

// Auth provider status and diagnostics
router.get('/status', (req, res, next) => authController.getAuthStatus(req, res, next));
router.get('/me', requireAuth, (req, res) => authController.me(req, res));

// Login endpoint with request validation
router.post(
  '/login',
  protectAuthRequests,
  validateRequest({ body: loginSchema }),
  (req, res, next) => authController.login(req, res, next)
);

// Registration endpoint with request validation
router.post(
  '/register',
  validateRequest({ body: registerSchema }),
  (req, res, next) => authController.register(req, res, next)
);

// Password reset request endpoint
router.post(
  '/forgot-password',
  validateRequest({ body: forgotPasswordSchema }),
  (req, res, next) => authController.forgotPassword(req, res, next)
);

router.post('/logout', (req, res) => authController.logout(req, res));

export default router;
