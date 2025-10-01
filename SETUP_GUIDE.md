# CeyLuxe Tourism Website - Backend Integration Setup

This guide will help you set up the separated backend and integrate it with your existing frontend.

## Project Structure

After completion, your project will have this structure:

```
Tourism-website-ceyluxe/
├── ceyluxe/                          # Frontend (React + Vite)
│   ├── src/
│   │   ├── services/
│   │   │   ├── apiService.js         # New API service
│   │   │   ├── newDatabaseService.js # Updated database service
│   │   │   └── authService.js        # Updated auth service
│   │   └── ...
│   ├── .env.example
│   ├── Dockerfile
│   ├── Dockerfile.dev
│   └── nginx.conf
├── ceyluxe-backend/                  # New Backend (Node.js + Express)
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── services/
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── Dockerfile
├── docker-compose.yml               # Production deployment
├── docker-compose.dev.yml          # Development environment
└── SETUP_GUIDE.md                  # This file
```

## Setup Instructions

### 1. Backend Setup

#### Install Dependencies
```bash
cd ceyluxe-backend
npm install
```

#### Environment Configuration
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Firebase Admin SDK configuration in `.env`:
   - Go to Firebase Console
   - Project Settings > Service Accounts
   - Generate new private key
   - Add the details to your `.env` file

3. Configure admin emails in `.env`:
   ```
   ADMIN_EMAILS=admin@example.com,admin2@example.com
   ```

#### Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

### 2. Frontend Setup

#### Environment Configuration
1. Copy `.env.example` to `.env`:
   ```bash
   cd ceyluxe
   cp .env.example .env
   ```

2. Configure your environment variables:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_FIREBASE_API_KEY=your-firebase-api-key
   # ... other Firebase config
   ```

#### Update Database Service Import
You need to update your components to use the new database service. In any file that imports the old database service, change:

```javascript
// Old import
import databaseService from '../services/databaseService.js';

// New import
import databaseService from '../services/newDatabaseService.js';
```

#### Start Frontend
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3. Docker Deployment

#### Development Environment
```bash
# Run both frontend and backend in development mode
docker-compose -f docker-compose.dev.yml up --build
```

#### Production Environment
```bash
# Build and run production containers
docker-compose up --build -d
```

### 4. Key Changes Made

#### Backend Features
- ✅ RESTful API with Express.js
- ✅ Firebase Admin SDK integration
- ✅ JWT authentication
- ✅ File upload handling
- ✅ Input validation
- ✅ Error handling
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Security headers

#### Frontend Updates
- ✅ New API service layer
- ✅ Updated authentication flow
- ✅ Backward-compatible database service
- ✅ Environment configuration

### 5. API Endpoints

The backend provides these main endpoints:

- **Authentication**: `/api/auth/*`
- **Packages**: `/api/packages/*`
- **Categories**: `/api/categories/*`
- **Customers**: `/api/customers/*`
- **Bookings**: `/api/bookings/*`
- **Upload**: `/api/upload/*`
- **Analytics**: `/api/analytics/*`

### 6. Migration Steps

1. **Start Backend**: Get the backend running first
2. **Test API**: Use the health check endpoint: `http://localhost:5000/health`
3. **Update Frontend**: Change database service imports in your components
4. **Test Authentication**: Ensure admin login works through the API
5. **Test CRUD Operations**: Verify packages, categories, etc. work through API
6. **Deploy**: Use Docker for production deployment

### 7. Environment Variables Reference

#### Backend (.env)
```
PORT=5000
NODE_ENV=development
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:5173
ADMIN_EMAILS=admin@example.com
```

#### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 8. Security Considerations

- Keep your Firebase private key secure
- Use strong JWT secrets in production
- Configure proper CORS origins
- Implement rate limiting
- Use HTTPS in production
- Regularly update dependencies

### 9. Troubleshooting

#### Common Issues:

1. **CORS Errors**: Check `FRONTEND_URL` in backend `.env`
2. **Authentication Fails**: Verify Firebase Admin SDK configuration
3. **File Uploads Don't Work**: Check uploads directory permissions
4. **API Not Accessible**: Ensure backend is running on correct port

#### Logs:
- Backend logs: Check console output when running `npm run dev`
- Frontend logs: Check browser developer console
- Docker logs: `docker-compose logs -f service_name`

### 10. Next Steps

- Set up CI/CD pipeline
- Configure production database
- Set up monitoring and logging
- Implement backup strategies
- Add API documentation (Swagger)
- Set up SSL certificates for production

## Support

If you encounter any issues during setup, check:
1. All environment variables are correctly set
2. Firebase project is properly configured
3. Network connectivity between frontend and backend
4. Firestore rules allow admin operations

The setup maintains backward compatibility, so your existing frontend should work with minimal changes once you update the database service imports.