import React, { useState, useEffect } from 'react';
import imageUtils from '../utils/imageUtils';

const LocalImage = ({ src, alt, className, fallback, forceRefresh, ...props }) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const loadImage = () => {
      setIsLoading(true);
      setHasError(false);

      // Handle base64 data URLs directly
      if (src && src.startsWith('data:')) {
        setImageSrc(src);
        setIsLoading(false);
        return;
      }

      // Handle blob URLs directly
      if (src && src.startsWith('blob:')) {
        setImageSrc(src);
        setIsLoading(false);
        return;
      }

      // If src starts with /images/packages/ or /images/Categories/, it's a local stored image
      if (src && (src.startsWith('/images/packages/') || src.startsWith('/images/Categories/'))) {
        const fileName = src.split('/').pop();
        const imageType = src.startsWith('/images/Categories/') ? 'categories' : 'packages';
        const storedImage = imageUtils.getStoredImage(fileName, imageType);
        
        if (storedImage && storedImage.dataUrl) {
          setImageSrc(storedImage.dataUrl);
          setIsLoading(false);
        } else {
          // Try to load from actual file path (if it exists in public folder)
          const img = new Image();
          img.onload = () => {
            setImageSrc(src);
            setIsLoading(false);
          };
          img.onerror = () => {
            setHasError(true);
            setIsLoading(false);
            if (fallback) {
              setImageSrc(fallback);
            }
          };
          img.src = src;
        }
      } else if (src) {
        // Regular image URL
        const img = new Image();
        img.onload = () => {
          setImageSrc(src);
          setIsLoading(false);
        };
        img.onerror = () => {
          setHasError(true);
          setIsLoading(false);
          if (fallback) {
            setImageSrc(fallback);
          }
        };
        img.src = src;
      } else {
        setIsLoading(false);
        setHasError(true);
        if (fallback) {
          setImageSrc(fallback);
        }
      }
    };

    loadImage();
  }, [src, fallback, refreshKey]); // Re-run when src changes or when forced to refresh

  // Force refresh when forceRefresh prop changes
  useEffect(() => {
    if (forceRefresh) {
      setRefreshKey(prev => prev + 1);
    }
  }, [forceRefresh]);

  if (isLoading) {
    return (
      <div className={`bg-gray-200 animate-pulse flex items-center justify-center ${className}`} {...props}>
        <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
      </div>
    );
  }

  if (hasError && !fallback) {
    return (
      <div className={`bg-gray-100 flex items-center justify-center ${className}`} {...props}>
        <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      {...props}
      onError={() => {
        setHasError(true);
        if (fallback) {
          setImageSrc(fallback);
        }
      }}
    />
  );
};

export default LocalImage;