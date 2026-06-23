import express from 'express';
import {
  register, login, getMe, logout,
  refreshAccessToken, forgotPassword, resetPassword,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/securityMiddleware.js';
import { auditLog } from '../middleware/auditLogger.js';

const router = express.Router();

// Auth-rate-limited routes
router.post('/register',       authLimiter, auditLog('REGISTER'), register);
router.post('/login',          authLimiter, auditLog('LOGIN'),    login);
router.post('/logout',         protect,     auditLog('LOGOUT'),   logout);
router.post('/refresh',        refreshAccessToken);
router.post('/forgot-password', authLimiter, forgotPassword);
router.post('/reset-password/:token', authLimiter, resetPassword);
router.get('/me',              protect, getMe);

export default router;
