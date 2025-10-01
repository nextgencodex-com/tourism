import express from 'express';
import { body, param } from 'express-validator';
import { categoryController } from '../controllers/categoryController.js';
import { authenticateToken, optionalAuth } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validation.js';

const router = express.Router();

// @route   GET /api/categories
// @desc    Get all categories
// @access  Public
router.get('/', optionalAuth, categoryController.getAllCategories);

// @route   GET /api/categories/:id
// @desc    Get category by ID
// @access  Public
router.get('/:id', [
  param('id').notEmpty().withMessage('Category ID is required')
], validateRequest, categoryController.getCategoryById);

// @route   POST /api/categories
// @desc    Create new category
// @access  Private (Admin only)
router.post('/', authenticateToken, [
  body('title').notEmpty().withMessage('Category title is required'),
  body('description').notEmpty().withMessage('Category description is required')
], validateRequest, categoryController.createCategory);

// @route   PUT /api/categories/:id
// @desc    Update category
// @access  Private (Admin only)
router.put('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Category ID is required')
], validateRequest, categoryController.updateCategory);

// @route   DELETE /api/categories/:id
// @desc    Delete category
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Category ID is required')
], validateRequest, categoryController.deleteCategory);

export default router;