import express from 'express';
import { body, param } from 'express-validator';
import { packageController } from '../controllers/packageController.js';
import { authenticateToken, optionalAuth } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validation.js';

const router = express.Router();

// @route   GET /api/packages
// @desc    Get all packages
// @access  Public
router.get('/', optionalAuth, packageController.getAllPackages);

// @route   GET /api/packages/:id
// @desc    Get package by ID
// @access  Public
router.get('/:id', [
  param('id').notEmpty().withMessage('Package ID is required')
], validateRequest, packageController.getPackageById);

// @route   POST /api/packages
// @desc    Create new package
// @access  Private (Admin only)
router.post('/', authenticateToken, [
  body('title').notEmpty().withMessage('Package title is required'),
  body('description').notEmpty().withMessage('Package description is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('duration').notEmpty().withMessage('Duration is required'),
  body('category').notEmpty().withMessage('Category is required')
], validateRequest, packageController.createPackage);

// @route   PUT /api/packages/:id
// @desc    Update package
// @access  Private (Admin only)
router.put('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Package ID is required')
], validateRequest, packageController.updatePackage);

// @route   DELETE /api/packages/:id
// @desc    Delete package
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Package ID is required')
], validateRequest, packageController.deletePackage);

// @route   GET /api/packages/category/:categoryId
// @desc    Get packages by category
// @access  Public
router.get('/category/:categoryId', [
  param('categoryId').notEmpty().withMessage('Category ID is required')
], validateRequest, packageController.getPackagesByCategory);

export default router;