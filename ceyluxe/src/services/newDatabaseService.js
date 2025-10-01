// New Database Service that uses the backend API
import apiService from './apiService';

export const databaseService = {
  // Collections reference (for compatibility)
  COLLECTIONS: {
    PACKAGES: 'tour_packages',
    CUSTOMERS: 'customers',
    BOOKINGS: 'bookings',
    CUSTOMIZED_PACKAGES: 'customized_packages',
    ANALYTICS: 'analytics',
    CATEGORIES: 'tour_categories'
  },

  // Tour Packages CRUD Operations
  packages: {
    // Get all packages
    async getAll() {
      try {
        const response = await apiService.getAllPackages();
        return response;
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Get package by ID
    async getById(id) {
      try {
        const response = await apiService.getPackageById(id);
        return response;
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Create new package
    async create(packageData) {
      try {
        const response = await apiService.createPackage(packageData);
        return response;
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Update package
    async update(id, packageData) {
      try {
        const response = await apiService.updatePackage(id, packageData);
        return response;
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Delete package
    async delete(id) {
      try {
        const response = await apiService.deletePackage(id);
        return response;
      } catch (error) {
        return { success: false, error: error.message };
      }
    },

    // Listen to real-time updates (simulated with polling for now)
    onSnapshot(callback) {
      // For real-time updates, you might want to implement WebSocket connection
      // For now, we'll return a simple polling mechanism
      const intervalId = setInterval(async () => {
        try {
          const response = await this.getAll();
          if (response.success) {
            callback(response.data);
          }
        } catch (error) {
          console.error('Error in packages snapshot:', error);
        }
      }, 5000); // Poll every 5 seconds

      // Return unsubscribe function
      return () => clearInterval(intervalId);
    }
  },

  // Customer Management
  customers: {
    // Get all customers
    async getAll() {
      try {
        const response = await apiService.getAllCustomers();
        return response;
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Create customer
    async create(customerData) {
      try {
        const response = await apiService.createCustomer(customerData);
        return response;
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    }
  },

  // Booking Management
  bookings: {
    // Get all bookings
    async getAll() {
      try {
        const response = await apiService.getAllBookings();
        return response;
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Create booking
    async create(bookingData) {
      try {
        const response = await apiService.createBooking(bookingData);
        return response;
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    }
  },

  // Customized Packages CRUD Operations
  customizedPackages: {
    // Get all customized packages
    async getAll() {
      try {
        const response = await apiService.getAllCustomizedPackages();
        return response;
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Create customized package
    async create(customizedPackageData) {
      try {
        const response = await apiService.createCustomizedPackage(customizedPackageData);
        return response;
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Get customized package by ID
    async getById() {
      try {
        // This would need to be implemented in the backend if needed
        throw new Error('Not implemented yet');
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Update customized package status
    async updateStatus(id, status) {
      try {
        const response = await apiService.updateCustomizedPackageStatus(id, status);
        return response;
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Real-time listener for customized packages
    onSnapshot(callback) {
      const intervalId = setInterval(async () => {
        try {
          const response = await this.getAll();
          if (response.success) {
            callback(response.data);
          }
        } catch (error) {
          console.error('Error in customized packages snapshot:', error);
        }
      }, 5000);

      return () => clearInterval(intervalId);
    }
  },

  // Image Upload Helper
  async uploadImage(file) {
    try {
      const response = await apiService.uploadSingleImage(file);
      return {
        success: response.success,
        url: response.data?.url || '',
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        url: '',
        error: error.message
      };
    }
  },

  // Image Delete Helper
  async deleteImage(imageUrl) {
    try {
      // Extract filename from URL
      const fileName = imageUrl.split('/').pop();
      const response = await apiService.deleteImage(fileName);
      return response;
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Analytics Helper
  async getAnalytics() {
    try {
      const response = await apiService.getAnalytics();
      return response;
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  // Category CRUD Operations
  async getCategories() {
    try {
      const response = await apiService.getAllCategories();
      return response.success ? response.data : [];
    } catch {
      return [];
    }
  },

  async getCategoryById(categoryId) {
    try {
      const response = await apiService.getCategoryById(categoryId);
      return response.success ? response.data : null;
    } catch {
      return null;
    }
  },

  async addCategory(categoryData) {
    const response = await apiService.createCategory(categoryData);
    if (!response.success) {
      throw new Error(response.error);
    }
    return response.data;
  },

  async updateCategory(categoryId, categoryData) {
    const response = await apiService.updateCategory(categoryId, categoryData);
    if (!response.success) {
      throw new Error(response.error);
    }
    return response.data;
  },

  async deleteCategory(categoryId) {
    const response = await apiService.deleteCategory(categoryId);
    if (!response.success) {
      throw new Error(response.error);
    }
    return response;
  }
};

export default databaseService;