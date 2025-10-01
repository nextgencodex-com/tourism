import databaseService from '../services/databaseService.js';

export const bookingController = {
  // Get all bookings
  async getAllBookings(req, res, next) {
    try {
      const result = await databaseService.getAll(databaseService.COLLECTIONS.BOOKINGS);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Get booking by ID
  async getBookingById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.getById(databaseService.COLLECTIONS.BOOKINGS, id);
      
      if (!result.success) {
        return res.status(404).json({
          success: false,
          data: null,
          error: result.error
        });
      }

      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Create new booking
  async createBooking(req, res, next) {
    try {
      const bookingData = {
        ...req.body,
        status: 'pending'
      };

      const result = await databaseService.create(databaseService.COLLECTIONS.BOOKINGS, bookingData);
      
      res.status(201).json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Update booking
  async updateBooking(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await databaseService.update(databaseService.COLLECTIONS.BOOKINGS, id, updateData);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete booking
  async deleteBooking(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.delete(databaseService.COLLECTIONS.BOOKINGS, id);
      
      res.json({
        success: result.success,
        data: { id },
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Get all customized packages
  async getAllCustomizedPackages(req, res, next) {
    try {
      const result = await databaseService.getAll(databaseService.COLLECTIONS.CUSTOMIZED_PACKAGES);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Create customized package
  async createCustomizedPackage(req, res, next) {
    try {
      const customizedPackageData = {
        ...req.body,
        status: 'pending'
      };

      const result = await databaseService.create(databaseService.COLLECTIONS.CUSTOMIZED_PACKAGES, customizedPackageData);
      
      res.status(201).json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Update customized package status
  async updateCustomizedPackageStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const result = await databaseService.update(databaseService.COLLECTIONS.CUSTOMIZED_PACKAGES, id, { status });
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  }
};