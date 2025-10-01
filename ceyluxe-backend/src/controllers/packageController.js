import databaseService from '../services/databaseService.js';

export const packageController = {
  // Get all packages
  async getAllPackages(req, res, next) {
    try {
      const result = await databaseService.getAll(databaseService.COLLECTIONS.PACKAGES);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Get package by ID
  async getPackageById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.getById(databaseService.COLLECTIONS.PACKAGES, id);
      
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

  // Create new package
  async createPackage(req, res, next) {
    try {
      const packageData = {
        ...req.body,
        status: 'active'
      };

      const result = await databaseService.create(databaseService.COLLECTIONS.PACKAGES, packageData);
      
      res.status(201).json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Update package
  async updatePackage(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await databaseService.update(databaseService.COLLECTIONS.PACKAGES, id, updateData);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete package
  async deletePackage(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.delete(databaseService.COLLECTIONS.PACKAGES, id);
      
      res.json({
        success: result.success,
        data: { id },
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Get packages by category
  async getPackagesByCategory(req, res, next) {
    try {
      const { categoryId } = req.params;
      const result = await databaseService.queryWhere(
        databaseService.COLLECTIONS.PACKAGES,
        'category',
        '==',
        categoryId
      );
      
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