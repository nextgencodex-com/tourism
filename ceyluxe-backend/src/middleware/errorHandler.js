export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log error
  console.error('Error:', err);

  // Firebase errors
  if (err.code) {
    switch (err.code) {
      case 'permission-denied':
        error.message = 'Permission denied';
        error.statusCode = 403;
        break;
      case 'not-found':
        error.message = 'Resource not found';
        error.statusCode = 404;
        break;
      case 'already-exists':
        error.message = 'Resource already exists';
        error.statusCode = 409;
        break;
      case 'invalid-argument':
        error.message = 'Invalid argument provided';
        error.statusCode = 400;
        break;
      default:
        error.message = 'Internal server error';
        error.statusCode = 500;
    }
  }

  // Validation errors
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error.message = message.join(', ');
    error.statusCode = 400;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error.message = 'Invalid token';
    error.statusCode = 401;
  }

  if (err.name === 'TokenExpiredError') {
    error.message = 'Token expired';
    error.statusCode = 401;
  }

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    error.message = 'File too large';
    error.statusCode = 400;
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    error.message = 'Unexpected file field';
    error.statusCode = 400;
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};