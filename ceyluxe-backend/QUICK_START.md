# Quick Start Guide

## Current Status
The backend server is now configured to run without crashing even if Firebase credentials are not properly set up. You'll see warning messages, but the server will start with mock Firebase services.

## To Get the Backend Fully Working

### 1. **Run the setup script** (Windows):
```bash
setup.bat
```

### 2. **Configure Firebase Admin SDK**:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Project Settings** (gear icon)
4. Navigate to **Service Accounts** tab
5. Click **"Generate new private key"**
6. Download the JSON file

### 3. **Update .env file**:

Open the `.env` file and replace these values with your Firebase service account details:

```env
FIREBASE_PROJECT_ID=your-actual-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_ACTUAL_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
```

### 4. **Start the server**:
```bash
npm run dev
```

## Quick Test

Once running, test the health endpoint:
- Open browser to: `http://localhost:5000/health`
- You should see: `{"status":"OK","message":"CeyLuxe Backend API is running"}`

## Current Features Working

Even without Firebase configuration, these features work:
- ✅ Server starts without crashing
- ✅ API endpoints respond (with mock data)
- ✅ Health check endpoint
- ✅ Authentication middleware (with warnings)
- ✅ File upload endpoints
- ✅ CORS configuration

## When Firebase is Configured

All these features will work with real data:
- 🔥 Real database operations
- 🔥 Actual user authentication
- 🔥 File storage
- 🔥 Real-time data sync

## Frontend Integration

To connect your frontend:
1. Ensure backend is running on `http://localhost:5000`
2. Update frontend `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Update imports in React components:
   ```javascript
   // Change this:
   import databaseService from '../services/databaseService.js';
   
   // To this:
   import databaseService from '../services/newDatabaseService.js';
   ```

## Need Help?

Check the main `SETUP_GUIDE.md` in the project root for detailed instructions.