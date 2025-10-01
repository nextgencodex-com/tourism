import express from 'express';
import { body } from 'express-validator';
import { authController } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validation.js';

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Admin login with Firebase ID token
// @access  Public
router.post('/login', [
  body('idToken').notEmpty().withMessage('ID token is required')
], validateRequest, authController.login);

// @route   GET /api/auth/verify
// @desc    Verify JWT token
// @access  Private
router.get('/verify', authenticateToken, authController.verifyToken);

// @route   POST /api/auth/logout
// @desc    Logout (client-side token removal)
// @access  Private
router.post('/logout', authenticateToken, authController.logout);

export default router;