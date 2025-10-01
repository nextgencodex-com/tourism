import express from 'express';
import { body, param } from 'express-validator';
import { bookingController } from '../controllers/bookingController.js';
import { authenticateToken } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validation.js';

const router = express.Router();

// Regular Bookings
// @route   GET /api/bookings
// @desc    Get all bookings
// @access  Private (Admin only)
router.get('/', authenticateToken, bookingController.getAllBookings);

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private (Admin only)
router.get('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Booking ID is required')
], validateRequest, bookingController.getBookingById);

// @route   POST /api/bookings
// @desc    Create new booking
// @access  Public
router.post('/', [
  body('packageId').notEmpty().withMessage('Package ID is required'),
  body('customerName').notEmpty().withMessage('Customer name is required'),
  body('customerEmail').isEmail().withMessage('Valid email is required'),
  body('customerPhone').notEmpty().withMessage('Phone number is required'),
  body('travelDate').notEmpty().withMessage('Travel date is required'),
  body('numberOfPeople').isNumeric().withMessage('Number of people must be a number')
], validateRequest, bookingController.createBooking);

// @route   PUT /api/bookings/:id
// @desc    Update booking
// @access  Private (Admin only)
router.put('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Booking ID is required')
], validateRequest, bookingController.updateBooking);

// @route   DELETE /api/bookings/:id
// @desc    Delete booking
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, [
  param('id').notEmpty().withMessage('Booking ID is required')
], validateRequest, bookingController.deleteBooking);

// Customized Packages
// @route   GET /api/bookings/customized
// @desc    Get all customized packages
// @access  Private (Admin only)
router.get('/customized', authenticateToken, bookingController.getAllCustomizedPackages);

// @route   POST /api/bookings/customized
// @desc    Create customized package request
// @access  Public
router.post('/customized', [
  body('customerName').notEmpty().withMessage('Customer name is required'),
  body('customerEmail').isEmail().withMessage('Valid email is required'),
  body('customerPhone').notEmpty().withMessage('Phone number is required'),
  body('requirements').notEmpty().withMessage('Requirements are required')
], validateRequest, bookingController.createCustomizedPackage);

// @route   PUT /api/bookings/customized/:id/status
// @desc    Update customized package status
// @access  Private (Admin only)
router.put('/customized/:id/status', authenticateToken, [
  param('id').notEmpty().withMessage('Customized package ID is required'),
  body('status').isIn(['pending', 'approved', 'rejected']).withMessage('Invalid status')
], validateRequest, bookingController.updateCustomizedPackageStatus);

export default router;