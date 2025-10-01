import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  orderBy,
  where,
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';
import imageUtils from '../utils/imageUtils';

// Collections constants
const COLLECTIONS = {
  PACKAGES: 'tour_packages',
  CUSTOMERS: 'customers',
  BOOKINGS: 'bookings',
  CUSTOMIZED_PACKAGES: 'customized_packages',
  ANALYTICS: 'analytics',
  CATEGORIES: 'tour_categories'
};

export const databaseService = {
  // Collections reference
  COLLECTIONS,

  // Tour Packages CRUD Operations
  packages: {
    // Get all packages
    async getAll() {
      try {
        const q = query(
          collection(db, COLLECTIONS.PACKAGES),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const packages = [];
        querySnapshot.forEach((doc) => {
          packages.push({
            id: doc.id,
            ...doc.data()
          });
        });
        return { success: true, data: packages, error: null };
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Get package by ID
    async getById(id) {
      try {
        const docRef = doc(db, COLLECTIONS.PACKAGES, id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          return {
            success: true,
            data: { id: docSnap.id, ...docSnap.data() },
            error: null
          };
        } else {
          return {
            success: false,
            data: null,
            error: 'Package not found'
          };
        }
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Create new package
    async create(packageData) {
      try {
        const docData = {
          ...packageData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          status: 'active'
        };

        const docRef = await addDoc(collection(db, COLLECTIONS.PACKAGES), docData);
        return {
          success: true,
          data: { id: docRef.id, ...docData },
          error: null
        };
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Update package
    async update(id, packageData) {
      try {
        const updateData = {
          ...packageData,
          updatedAt: serverTimestamp()
        };

        const docRef = doc(db, COLLECTIONS.PACKAGES, id);
        await updateDoc(docRef, updateData);
        
        return {
          success: true,
          data: { id, ...updateData },
          error: null
        };
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Delete package
    async delete(id) {
      try {
        const docRef = doc(db, COLLECTIONS.PACKAGES, id);
        await deleteDoc(docRef);
        return { success: true, error: null };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },

    // Listen to real-time updates
    onSnapshot(callback) {
      const q = query(
        collection(db, COLLECTIONS.PACKAGES),
        orderBy('createdAt', 'desc')
      );
      
      return onSnapshot(q, (querySnapshot) => {
        const packages = [];
        querySnapshot.forEach((doc) => {
          packages.push({
            id: doc.id,
            ...doc.data()
          });
        });
        callback(packages);
      });
    }
  },

  // Customer Management
  customers: {
    // Get all customers
    async getAll() {
      try {
        const q = query(
          collection(db, COLLECTIONS.CUSTOMERS),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const customers = [];
        querySnapshot.forEach((doc) => {
          customers.push({
            id: doc.id,
            ...doc.data()
          });
        });
        return { success: true, data: customers, error: null };
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Create customer
    async create(customerData) {
      try {
        const docData = {
          ...customerData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, COLLECTIONS.CUSTOMERS), docData);
        return {
          success: true,
          data: { id: docRef.id, ...docData },
          error: null
        };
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
        const q = query(
          collection(db, COLLECTIONS.BOOKINGS),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const bookings = [];
        querySnapshot.forEach((doc) => {
          bookings.push({
            id: doc.id,
            ...doc.data()
          });
        });
        return { success: true, data: bookings, error: null };
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Create booking
    async create(bookingData) {
      try {
        const docData = {
          ...bookingData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          status: 'pending'
        };

        const docRef = await addDoc(collection(db, COLLECTIONS.BOOKINGS), docData);
        return {
          success: true,
          data: { id: docRef.id, ...docData },
          error: null
        };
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
        const q = query(
          collection(db, COLLECTIONS.CUSTOMIZED_PACKAGES),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const customizedPackages = [];
        querySnapshot.forEach((doc) => {
          customizedPackages.push({
            id: doc.id,
            ...doc.data()
          });
        });
        return { success: true, data: customizedPackages, error: null };
      } catch (error) {
        return { success: false, data: [], error: error.message };
      }
    },

    // Create customized package
    async create(customizedPackageData) {
      try {
        const docData = {
          ...customizedPackageData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          status: 'pending'
        };

        const docRef = await addDoc(collection(db, COLLECTIONS.CUSTOMIZED_PACKAGES), docData);
        return {
          success: true,
          data: { id: docRef.id, ...docData },
          error: null
        };
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Get customized package by ID
    async getById(id) {
      try {
        const docRef = doc(db, COLLECTIONS.CUSTOMIZED_PACKAGES, id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          return {
            success: true,
            data: { id: docSnap.id, ...docSnap.data() },
            error: null
          };
        } else {
          return { success: false, data: null, error: 'Customized package not found' };
        }
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Update customized package status
    async updateStatus(id, status) {
      try {
        const docRef = doc(db, COLLECTIONS.CUSTOMIZED_PACKAGES, id);
        await updateDoc(docRef, {
          status: status,
          updatedAt: serverTimestamp()
        });
        return { success: true, data: { id, status }, error: null };
      } catch (error) {
        return { success: false, data: null, error: error.message };
      }
    },

    // Real-time listener for customized packages
    onSnapshot(callback) {
      try {
        const q = query(
          collection(db, COLLECTIONS.CUSTOMIZED_PACKAGES),
          orderBy('createdAt', 'desc')
        );
        
        return onSnapshot(q, (querySnapshot) => {
          const customizedPackages = [];
          querySnapshot.forEach((doc) => {
            customizedPackages.push({
              id: doc.id,
              ...doc.data()
            });
          });
          callback(customizedPackages);
        });
      } catch (error) {
        console.error('Error setting up real-time listener:', error);
        return () => {}; // Return empty unsubscribe function
      }
    }
  },

  // Local Image Upload Helper
  async uploadImage(file, fileName) {
    try {
      // Validate the image file
      const validation = imageUtils.validateImageFile(file);
      if (!validation.valid) {
        return {
          success: false,
          url: '',
          error: validation.error
        };
      }

      // Generate unique filename
      const uniqueFileName = imageUtils.generateFileName(file.name, 'package_');
      
      // Store image locally (for development)
      const result = await imageUtils.storeImageLocally(file, uniqueFileName);
      
      return result;
    } catch (error) {
      return {
        success: false,
        url: '',
        error: error.message
      };
    }
  },

  // Local Image Delete Helper
  async deleteImage(imageUrl) {
    try {
      // Extract filename from URL
      const fileName = imageUrl.split('/').pop();
      
      // Remove from local storage
      const result = imageUtils.removeStoredImage(fileName);
      
      return result;
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Analytics Helper
  async getAnalytics() {
    try {
      // Get recent bookings
      const bookingsResult = await this.bookings.getAll();
      const packagesResult = await this.packages.getAll();
      const customersResult = await this.customers.getAll();

      const analytics = {
        totalBookings: bookingsResult.data?.length || 0,
        totalPackages: packagesResult.data?.length || 0,
        totalCustomers: customersResult.data?.length || 0,
        recentBookings: bookingsResult.data?.slice(0, 5) || [],
        topPackages: packagesResult.data?.slice(0, 3) || []
      };

      return { success: true, data: analytics, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  // Category CRUD Operations
  async getCategories() {
    try {
      const q = query(
        collection(db, COLLECTIONS.CATEGORIES),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const categories = [];
      querySnapshot.forEach((doc) => {
        const category = {
          id: doc.id,
          ...doc.data(),
          isStatic: false
        };
        categories.push(category);
      });
      return categories;
    } catch (error) {
      return [];
    }
  },

  async getCategoryById(categoryId) {
    try {
      const docRef = doc(db, COLLECTIONS.CATEGORIES, categoryId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      return null;
    }
  },

  async addCategory(categoryData) {
    try {
      const docData = {
        ...categoryData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isStatic: false
      };

      // If category has a custom ID, use setDoc, otherwise use addDoc
      if (categoryData.id) {
        const docRef = doc(db, COLLECTIONS.CATEGORIES, categoryData.id);
        
        // Check if document already exists
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          throw new Error(`Category with ID "${categoryData.id}" already exists`);
        }
        
        await setDoc(docRef, docData);
        return { id: categoryData.id, ...docData };
      } else {
        // Auto-generate ID
        const docRef = await addDoc(collection(db, COLLECTIONS.CATEGORIES), docData);
        return { id: docRef.id, ...docData };
      }
    } catch (error) {
      throw error;
    }
  },

  async updateCategory(categoryId, categoryData) {
    try {
      // Skip the existence check and try to update directly
      // Firebase will throw an error if the document doesn't exist
      const updateData = {
        ...categoryData,
        updatedAt: serverTimestamp()
      };

      const docRef = doc(db, COLLECTIONS.CATEGORIES, categoryId);
      
      try {
        await updateDoc(docRef, updateData);
        return { id: categoryId, ...updateData };
      } catch (updateError) {
        // If update fails, it might be because document doesn't exist
        if (updateError.message.includes('No document to update')) {
          // Document definitely doesn't exist
          throw new Error(`No document to update: Category with ID "${categoryId}" not found`);
        } else {
          // Some other error, rethrow it
          throw updateError;
        }
      }
    } catch (error) {
      throw error;
    }
  },

  async deleteCategory(categoryId) {
    try {
      // Skip the existence check and try to delete directly
      // Firebase will throw an error if the document doesn't exist
      const docRef = doc(db, COLLECTIONS.CATEGORIES, categoryId);
      
      try {
        await deleteDoc(docRef);
        return { success: true, id: categoryId };
      } catch (deleteError) {
        // If delete fails, it might be because document doesn't exist
        if (deleteError.message.includes('No document to delete') || 
            deleteError.code === 'not-found') {
          // Document doesn't exist, but that's okay for delete
          return { success: true, id: categoryId };
        } else {
          // Some other error, rethrow it
          throw deleteError;
        }
      }
    } catch (error) {
      throw error;
    }
  }
};

export default databaseService;