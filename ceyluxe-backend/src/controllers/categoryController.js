import databaseService from '../services/databaseService.js';

export const categoryController = {
  // Get all categories
  async getAllCategories(req, res, next) {
    try {
      const result = await databaseService.getAll(databaseService.COLLECTIONS.CATEGORIES);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Get category by ID
  async getCategoryById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.getById(databaseService.COLLECTIONS.CATEGORIES, id);
      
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

  // Create new category
  async createCategory(req, res, next) {
    try {
      const categoryData = {
        ...req.body,
        isStatic: false
      };

      // If custom ID is provided, use createWithId
      if (req.body.id) {
        const result = await databaseService.createWithId(
          databaseService.COLLECTIONS.CATEGORIES, 
          req.body.id, 
          categoryData
        );
        
        return res.status(201).json({
          success: result.success,
          data: result.data,
          error: result.error
        });
      }

      const result = await databaseService.create(databaseService.COLLECTIONS.CATEGORIES, categoryData);
      
      res.status(201).json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Update category
  async updateCategory(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await databaseService.update(databaseService.COLLECTIONS.CATEGORIES, id, updateData);
      
      res.json({
        success: result.success,
        data: result.data,
        error: result.error
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete category
  async deleteCategory(req, res, next) {
    try {
      const { id } = req.params;
      const result = await databaseService.delete(databaseService.COLLECTIONS.CATEGORIES, id);
      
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