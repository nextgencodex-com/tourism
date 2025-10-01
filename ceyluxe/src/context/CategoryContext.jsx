import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { databaseService } from '../services/databaseService';

const CategoryContext = createContext();

export const useCategories = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategories must be used within a CategoryProvider');
  }
  return context;
};

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Static categories data 
  const staticCategories = [
    {
      id: 'beach-holidays',
      title: 'Beach Holidays',
      description: 'Discover Sri Lanka\'s golden coast with pristine beaches and water activities',
      image: '/images/beach-1.jpg',
      isStatic: true
    },
    {
      id: 'adventure-tours',
      title: 'Adventure Tours',
      description: 'Thrilling experiences with hiking, climbing, and outdoor activities',
      image: '/images/ella.jpg',
      isStatic: true
    },
    {
      id: 'cultural-heritage',
      title: 'Cultural Heritage',
      description: 'Ancient temples, traditions, and rich cultural experiences',
      image: '/images/cultural-1.jpg',
      isStatic: true
    },
    {
      id: 'wildlife-nature',
      title: 'Wildlife & Nature',
      description: 'Explore national parks and encounter diverse wildlife',
      image: '/images/wildlife-1.jpg',
      isStatic: true
    },
    {
      id: 'honeymoon-packages',
      title: 'Honeymoon Packages',
      description: 'Romantic getaways for newlyweds and couples',
      image: '/images/honeymoon-1.jpg',
      isStatic: true
    },
    {
      id: 'pilgrimage-tours',
      title: 'Pilgrimage Tours',
      description: 'Sacred sites and spiritual journeys across Sri Lanka',
      image: '/images/cultural-2.jpg',
      isStatic: true
    },
    {
      id: 'family-vacations',
      title: 'Family Vacations',
      description: 'Perfect family-friendly adventures and activities',
      image: '/images/traveling.jpg',
      isStatic: true
    }
  ];

  // Load categories from Firebase
  useEffect(() => {
    loadCategories();
    
    // Set up real-time listener for categories
    const unsubscribe = setupCategoriesListener();
    
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const setupCategoriesListener = () => {
    try {
      const q = query(
        collection(db, 'tour_categories'),
        orderBy('createdAt', 'desc')
      );
      
      return onSnapshot(q, (querySnapshot) => {
        const dynamicCategories = [];
        querySnapshot.forEach((doc) => {
          const category = {
            id: doc.id,
            ...doc.data(),
            isStatic: false
          };
          dynamicCategories.push(category);
        });
        
        // Combine static categories with dynamic ones
        const allCategories = [...staticCategories, ...dynamicCategories];
        setCategories(allCategories);
        setIsLoading(false);
      }, (error) => {
        setError(error.message);
        setIsLoading(false);
      });
    } catch (error) {
      return null;
    }
  };

  const loadCategories = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const dynamicCategories = await databaseService.getCategories();
      
      // Combine static categories with dynamic ones
      const allCategories = [...staticCategories, ...dynamicCategories];
      
      setCategories(allCategories);
    } catch (err) {
      setError(err.message);
      // If error, just use static categories
      setCategories(staticCategories);
    } finally {
      setIsLoading(false);
    }
  };

  const addCategory = async (categoryData) => {
    try {
      setError(null);
      
      const newCategory = await databaseService.addCategory(categoryData);
      
      setCategories(prev => [...prev, newCategory]);
      return newCategory;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateCategory = async (categoryId, categoryData) => {
    try {
      setError(null);
      
      // Check if the category exists in our local state and it's not static
      const currentCategory = categories.find(cat => cat.id === categoryId);
      
      if (currentCategory && !currentCategory.isStatic) {
        // Direct update - let Firebase handle existence checking
        const updatedCategory = await databaseService.updateCategory(categoryId, categoryData);
        
        // Immediately update the local state
        setCategories(prev => 
          prev.map(cat => cat.id === categoryId ? updatedCategory : cat)
        );
        
        return updatedCategory;
      } else {
        if (currentCategory?.isStatic) {
          throw new Error('Cannot edit static categories');
        } else {
          throw new Error(`Category "${categoryId}" not found. Please refresh and try again.`);
        }
      }
    } catch (err) {
      setError(err.message);
      // Reload categories on error to ensure UI is in sync
      loadCategories();
      throw err;
    }
  };

  const deleteCategory = async (categoryId) => {
    try {
      setError(null);
      
      // Check if the category exists in our local state and it's not static
      const currentCategory = categories.find(cat => cat.id === categoryId);
      
      if (currentCategory && !currentCategory.isStatic) {
        // Direct delete - let Firebase handle existence checking
        await databaseService.deleteCategory(categoryId);
        
        // Immediately update the local state
        setCategories(prev => prev.filter(cat => cat.id !== categoryId));
        
        // Reload categories from Firebase to ensure sync
        setTimeout(() => {
          loadCategories();
        }, 1000);
      } else {
        if (currentCategory?.isStatic) {
          throw new Error('Cannot delete static categories');
        } else {
          throw new Error(`Category "${categoryId}" not found. Please refresh and try again.`);
        }
      }
    } catch (err) {
      setError(err.message);
      // Reload categories on error to ensure UI is in sync
      loadCategories();
      throw err;
    }
  };

  // Get only dynamic categories (for admin management)
  const getDynamicCategories = () => {
    return categories.filter(cat => !cat.isStatic);
  };

  // Get all categories (for public display)
  const getAllCategories = () => {
    return categories;
  };

  // Get category by ID
  const getCategoryById = (categoryId) => {
    return categories.find(cat => cat.id === categoryId);
  };

  const value = {
    categories,
    isLoading,
    error,
    addCategory,
    updateCategory,
    deleteCategory,
    loadCategories,
    getDynamicCategories,
    getAllCategories,
    getCategoryById,
    staticCategories
  };

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
};