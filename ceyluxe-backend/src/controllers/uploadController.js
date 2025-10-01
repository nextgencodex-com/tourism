import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads');
    
    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const fileExtension = path.extname(file.originalname);
    const filename = `${file.fieldname}-${uniqueSuffix}${fileExtension}`;
    cb(null, filename);
  }
});

// File filter for images
const fileFilter = (req, file, cb) => {
  // Check file type
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB default
  },
  fileFilter: fileFilter
});

export const uploadController = {
  // Upload single image
  async uploadSingleImage(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'No file uploaded'
        });
      }

      const fileUrl = `/uploads/${req.file.filename}`;
      
      res.json({
        success: true,
        data: {
          url: fileUrl,
          filename: req.file.filename,
          originalname: req.file.originalname,
          size: req.file.size
        },
        error: null
      });
    } catch (error) {
      next(error);
    }
  },

  // Upload multiple images
  async uploadMultipleImages(req, res, next) {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'No files uploaded'
        });
      }

      const uploadedFiles = req.files.map(file => ({
        url: `/uploads/${file.filename}`,
        filename: file.filename,
        originalname: file.originalname,
        size: file.size
      }));
      
      res.json({
        success: true,
        data: uploadedFiles,
        error: null
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete image
  async deleteImage(req, res, next) {
    try {
      const { filename } = req.params;
      const filePath = path.join(__dirname, '../../uploads', filename);
      
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({
          success: false,
          error: 'File not found'
        });
      }

      // Delete file
      fs.unlinkSync(filePath);
      
      res.json({
        success: true,
        data: { message: 'File deleted successfully' },
        error: null
      });
    } catch (error) {
      next(error);
    }
  }
};

// Export multer middleware
export const uploadSingle = upload.single('image');
export const uploadMultiple = upload.array('images', 10); // Maximum 10 files