import { db } from '../config/firebase.js';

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

  // Generic CRUD Operations
  async getAll(collection, orderBy = 'createdAt', direction = 'desc') {
    try {
      const querySnapshot = await db.collection(collection)
        .orderBy(orderBy, direction)
        .get();
      
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { success: true, data: items, error: null };
    } catch (error) {
      return { success: false, data: [], error: error.message };
    }
  },

  async getById(collection, id) {
    try {
      const doc = await db.collection(collection).doc(id).get();
      
      if (doc.exists) {
        return {
          success: true,
          data: { id: doc.id, ...doc.data() },
          error: null
        };
      } else {
        return {
          success: false,
          data: null,
          error: 'Document not found'
        };
      }
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  async create(collection, data) {
    try {
      const docData = {
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const docRef = await db.collection(collection).add(docData);
      return {
        success: true,
        data: { id: docRef.id, ...docData },
        error: null
      };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  async update(collection, id, data) {
    try {
      const updateData = {
        ...data,
        updatedAt: new Date()
      };

      await db.collection(collection).doc(id).update(updateData);
      
      return {
        success: true,
        data: { id, ...updateData },
        error: null
      };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  async delete(collection, id) {
    try {
      await db.collection(collection).doc(id).delete();
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async createWithId(collection, id, data) {
    try {
      const docData = {
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await db.collection(collection).doc(id).set(docData);
      return {
        success: true,
        data: { id, ...docData },
        error: null
      };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  // Query operations
  async queryWhere(collection, field, operator, value) {
    try {
      const querySnapshot = await db.collection(collection)
        .where(field, operator, value)
        .get();
      
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { success: true, data: items, error: null };
    } catch (error) {
      return { success: false, data: [], error: error.message };
    }
  },

  // Batch operations
  async batchWrite(operations) {
    try {
      const batch = db.batch();
      
      operations.forEach(operation => {
        const { type, collection, id, data } = operation;
        const docRef = db.collection(collection).doc(id);
        
        switch (type) {
          case 'set':
            batch.set(docRef, { ...data, updatedAt: new Date() });
            break;
          case 'update':
            batch.update(docRef, { ...data, updatedAt: new Date() });
            break;
          case 'delete':
            batch.delete(docRef);
            break;
        }
      });
      
      await batch.commit();
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

export default databaseService;