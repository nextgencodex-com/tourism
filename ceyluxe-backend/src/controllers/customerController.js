import databaseService from '../services/databaseService.js';

export const customerController = {
  // Get all customers
  async getAllCustomers(req, res, next) {
    try {
      const result = await databaseService.getAll(databaseService.COLLECTIONS.CUSTOMERS);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Get customer by ID
  async getCustomerById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.getById(databaseService.COLLECTIONS.CUSTOMERS, id);
      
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

  // Create new customer
  async createCustomer(req, res, next) {
    try {
      const customerData = req.body;

      const result = await databaseService.create(databaseService.COLLECTIONS.CUSTOMERS, customerData);
      
      res.status(201).json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Update customer
  async updateCustomer(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await databaseService.update(databaseService.COLLECTIONS.CUSTOMERS, id, updateData);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete customer
  async deleteCustomer(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.delete(databaseService.COLLECTIONS.CUSTOMERS, id);
      
      res.json({
        success: result.success,
        data: { id },
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  }
};