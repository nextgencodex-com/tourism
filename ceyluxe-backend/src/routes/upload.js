import express from 'express';
import { param } from 'express-validator';
import { uploadController, uploadSingle, uploadMultiple } from '../controllers/uploadController.js';
import { authenticateToken } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validation.js';

const router = express.Router();

// @route   POST /api/upload/single
// @desc    Upload single image
// @access  Private (Admin only)
router.post('/single', authenticateToken, uploadSingle, uploadController.uploadSingleImage);

// @route   POST /api/upload/multiple
// @desc    Upload multiple images
// @access  Private (Admin only)
router.post('/multiple', authenticateToken, uploadMultiple, uploadController.uploadMultipleImages);

// @route   DELETE /api/upload/:filename
// @desc    Delete uploaded image
// @access  Private (Admin only)
router.delete('/:filename', authenticateToken, [
  param('filename').notEmpty().withMessage('Filename is required')
], validateRequest, uploadController.deleteImage);

export default router;