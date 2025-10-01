import express from 'express';
import { body, param } from 'express-validator';
import { customerController } from '../controllers/customerController.js';
import { authenticateToken } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validation.js';

const router = express.Router();

// @route   GET /api/customers
// @desc    Get all customers
// @access  Private (Admin only)
router.get('/', authenticateToken, customerController.getAllCustomers);

// @route   GET /api/customers/:id
// @desc    Get customer by ID
// @access  Private (Admin only)
router.get('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Customer ID is required')
], validateRequest, customerController.getCustomerById);

// @route   POST /api/customers
// @desc    Create new customer
// @access  Public
router.post('/', [
  body('name').notEmpty().withMessage('Customer name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required')
], validateRequest, customerController.createCustomer);

// @route   PUT /api/customers/:id
// @desc    Update customer
// @access  Private (Admin only)
router.put('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Customer ID is required')
], validateRequest, customerController.updateCustomer);

// @route   DELETE /api/customers/:id
// @desc    Delete customer
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Customer ID is required')
], validateRequest, customerController.deleteCustomer);

export default router;