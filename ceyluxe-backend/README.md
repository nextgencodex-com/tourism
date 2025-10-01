# CeyLuxe Backend API

## Overview
This is the backend API for the CeyLuxe Tourism Website built with Node.js, Express.js, and Firebase.

## Features
- RESTful API design
- Firebase Authentication integration
- JWT token-based authorization
- File upload functionality
- Input validation and error handling
- Rate limiting and security headers
- Real-time data with Firestore

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase project with Firestore enabled
- Firebase Admin SDK service account key

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
1. Copy `.env.example` to `.env`
2. Fill in your Firebase configuration and other environment variables

### 3. Firebase Setup
1. Create a Firebase project
2. Enable Firestore Database
3. Generate a service account key from Firebase Console
4. Add the service account details to your `.env` file

### 4. Run the Application
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify token
- `POST /api/auth/logout` - Logout

### Packages
- `GET /api/packages` - Get all packages
- `GET /api/packages/:id` - Get package by ID
- `POST /api/packages` - Create package (Admin)
- `PUT /api/packages/:id` - Update package (Admin)
- `DELETE /api/packages/:id` - Delete package (Admin)
- `GET /api/packages/category/:categoryId` - Get packages by category

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Customers
- `GET /api/customers` - Get all customers (Admin)
- `GET /api/customers/:id` - Get customer by ID (Admin)
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer (Admin)
- `DELETE /api/customers/:id` - Delete customer (Admin)

### Bookings
- `GET /api/bookings` - Get all bookings (Admin)
- `GET /api/bookings/:id` - Get booking by ID (Admin)
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking (Admin)
- `DELETE /api/bookings/:id` - Delete booking (Admin)
- `GET /api/bookings/customized` - Get customized packages (Admin)
- `POST /api/bookings/customized` - Create customized package
- `PUT /api/bookings/customized/:id/status` - Update customized package status (Admin)

### Upload
- `POST /api/upload/single` - Upload single image (Admin)
- `POST /api/upload/multiple` - Upload multiple images (Admin)
- `DELETE /api/upload/:filename` - Delete image (Admin)

### Analytics
- `GET /api/analytics` - Get dashboard analytics (Admin)
- `GET /api/analytics/packages` - Get package statistics (Admin)
- `GET /api/analytics/trends` - Get booking trends (Admin)

## Response Format
All API responses follow this format:
```json
{
  "success": true|false,
  "data": {},
  "error": null|"error message"
}
```

## Security Features
- Helmet.js for security headers
- CORS configuration
- Rate limiting
- Input validation
- JWT authentication
- Firebase Admin SDK integration

## File Uploads
Images are stored locally in the `uploads` directory. In production, consider using cloud storage services like Firebase Storage or AWS S3.

## Error Handling
The API includes comprehensive error handling with appropriate HTTP status codes and descriptive error messages.

## Development
```bash
npm run dev
```
This starts the server with nodemon for auto-reloading during development.

## License
MIT