// Image utility functions for local storage
// This is a client-side utility for development purposes
// In production, you would implement proper server-side file upload handling

export const imageUtils = {
  // Convert file to base64 data URL for preview
  fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => {
        console.error('FileReader error:', error);
        reject(new Error('Failed to read file'));
      };
      reader.readAsDataURL(file);
    });
  },

  // Generate unique filename
  generateFileName(originalName, prefix = '') {
    const timestamp = Date.now();
    const extension = originalName.split('.').pop();
    const baseName = originalName.split('.')[0].replace(/[^a-zA-Z0-9]/g, '_');
    return `${prefix}${baseName}_${timestamp}.${extension}`;
  },

  // Validate image file
  validateImageFile(file, maxSizeMB = 2) { // Reduced from 5MB to 2MB for localStorage
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const maxSizeBytes = maxSizeMB * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Invalid file type. Please upload JPG, PNG, or WebP images.'
      };
    }

    if (file.size > maxSizeBytes) {
      return {
        valid: false,
        error: `File size too large. Maximum size is ${maxSizeMB}MB for local storage. Please compress your image.`
      };
    }

    return { valid: true, error: null };
  },

  // Get image preview URL
  getImagePreviewUrl(file) {
    if (file instanceof File) {
      return URL.createObjectURL(file);
    }
    return file; // Assume it's already a URL
  },

  // Clean up preview URLs to prevent memory leaks
  revokePreviewUrl(url) {
    if (url && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  },

  // For development: Store image data in localStorage with file info
  // In production, this would be replaced with actual file upload to server
  storeImageLocally(file, fileName, imageType = 'packages') {
    return new Promise(async (resolve, reject) => {
      try {
        // Check file size before processing
        const maxFileSizeMB = 2; // Reduced from 5MB to 2MB for localStorage
        const maxFileSizeBytes = maxFileSizeMB * 1024 * 1024;
        
        if (file.size > maxFileSizeBytes) {
          reject({
            success: false,
            url: '',
            error: `File too large for local storage. Maximum size is ${maxFileSizeMB}MB. Please use a smaller image or compress it.`
          });
          return;
        }

        // Check available localStorage space
        const storageKey = imageType === 'categories' ? 'ceyluxe_category_images' : 'ceyluxe_images';
        
        try {
          // Try to estimate available space
          const currentData = localStorage.getItem(storageKey) || '{}';
          const currentSize = new Blob([currentData]).size;
          const estimatedNewSize = file.size * 1.4; // Base64 overhead estimation
          
          // If current + new size might exceed ~4MB (safe limit), clean up old images
          if (currentSize + estimatedNewSize > 4 * 1024 * 1024) {
            console.log('localStorage approaching limit, cleaning up old images...');
            this.cleanupOldImages(imageType, 5); // Keep only 5 most recent images
          }
        } catch (e) {
          console.warn('Could not estimate localStorage usage:', e);
        }

        const dataUrl = await this.fileToDataUrl(file);
        const imageData = {
          fileName,
          dataUrl,
          originalName: file.name,
          size: file.size,
          type: file.type,
          timestamp: Date.now(),
          imageType
        };

        // Store in localStorage for development
        try {
          const storedImages = JSON.parse(localStorage.getItem(storageKey) || '{}');
          storedImages[fileName] = imageData;
          localStorage.setItem(storageKey, JSON.stringify(storedImages));
        } catch (storageError) {
          if (storageError.name === 'QuotaExceededError') {
            // Try to clean up and retry once
            console.log('localStorage quota exceeded, cleaning up and retrying...');
            this.cleanupOldImages(imageType, 3); // Keep only 3 most recent images
            
            try {
              const storedImages = JSON.parse(localStorage.getItem(storageKey) || '{}');
              storedImages[fileName] = imageData;
              localStorage.setItem(storageKey, JSON.stringify(storedImages));
            } catch (retryError) {
              reject({
                success: false,
                url: '',
                error: 'Storage quota exceeded. Please use smaller images or clear browser storage.'
              });
              return;
            }
          } else {
            throw storageError;
          }
        }

        const folderPath = imageType === 'categories' ? 'Categories' : 'packages';
        resolve({
          success: true,
          url: `/images/${folderPath}/${fileName}`,
          fileName,
          error: null
        });
      } catch (error) {
        console.error('Error in storeImageLocally:', error);
        reject({
          success: false,
          url: '',
          error: error.message || 'Failed to store image locally'
        });
      }
    });
  },

  // Get stored image data from localStorage
  getStoredImage(fileName, imageType = 'packages') {
    try {
      const storageKey = imageType === 'categories' ? 'ceyluxe_category_images' : 'ceyluxe_images';
      const storedImages = JSON.parse(localStorage.getItem(storageKey) || '{}');
      return storedImages[fileName] || null;
    } catch (error) {
      console.error('Error retrieving stored image:', error);
      return null;
    }
  },

  // Remove stored image from localStorage
  removeStoredImage(fileName, imageType = 'packages') {
    try {
      const storageKey = imageType === 'categories' ? 'ceyluxe_category_images' : 'ceyluxe_images';
      const storedImages = JSON.parse(localStorage.getItem(storageKey) || '{}');
      delete storedImages[fileName];
      localStorage.setItem(storageKey, JSON.stringify(storedImages));
      return { success: true };
    } catch (error) {
      console.error('Error removing stored image:', error);
      return { success: false, error: error.message };
    }
  },

  // List all stored images
  getAllStoredImages(imageType = 'packages') {
    try {
      const storageKey = imageType === 'categories' ? 'ceyluxe_category_images' : 'ceyluxe_images';
      const storedImages = JSON.parse(localStorage.getItem(storageKey) || '{}');
      return Object.values(storedImages);
    } catch (error) {
      console.error('Error getting stored images:', error);
      return [];
    }
  },

  // Clean up old images to free space
  cleanupOldImages(imageType = 'packages', keepCount = 5) {
    try {
      const storageKey = imageType === 'categories' ? 'ceyluxe_category_images' : 'ceyluxe_images';
      const storedImages = JSON.parse(localStorage.getItem(storageKey) || '{}');
      const images = Object.values(storedImages);
      
      if (images.length <= keepCount) {
        return; // No cleanup needed
      }

      // Sort by timestamp (newest first) and keep only the most recent ones
      const sortedImages = images.sort((a, b) => b.timestamp - a.timestamp);
      const imagesToKeep = sortedImages.slice(0, keepCount);
      
      // Create new storage object with only the images to keep
      const newStoredImages = {};
      imagesToKeep.forEach(img => {
        newStoredImages[img.fileName] = img;
      });
      
      localStorage.setItem(storageKey, JSON.stringify(newStoredImages));
      
      const removedCount = images.length - keepCount;
      console.log(`Cleaned up ${removedCount} old images from ${imageType} storage`);
      
      return { success: true, removedCount };
    } catch (error) {
      console.error('Error cleaning up old images:', error);
      return { success: false, error: error.message };
    }
  },

  // Get storage usage information
  getStorageInfo(imageType = 'packages') {
    try {
      const storageKey = imageType === 'categories' ? 'ceyluxe_category_images' : 'ceyluxe_images';
      const data = localStorage.getItem(storageKey) || '{}';
      const sizeInBytes = new Blob([data]).size;
      const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(2);
      const imageCount = Object.keys(JSON.parse(data)).length;
      
      return {
        sizeInBytes,
        sizeInMB,
        imageCount,
        storageKey
      };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return null;
    }
  }
};

export default imageUtils;