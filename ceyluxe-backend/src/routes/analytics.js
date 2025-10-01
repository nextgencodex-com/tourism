import express from 'express';
import { analyticsController } from '../controllers/analyticsController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/analytics
// @desc    Get dashboard analytics
// @access  Private (Admin only)
router.get('/', authenticateToken, analyticsController.getAnalytics);

// @route   GET /api/analytics/packages
// @desc    Get package statistics
// @access  Private (Admin only)
router.get('/packages', authenticateToken, analyticsController.getPackageStats);

// @route   GET /api/analytics/trends
// @desc    Get monthly booking trends
// @access  Private (Admin only)
router.get('/trends', authenticateToken, analyticsController.getBookingTrends);

export default router;