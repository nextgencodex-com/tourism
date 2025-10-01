# Firebase Setup Guide for CeyLuxe Tourism

## Issue: Permission Denied Error
The current error is due to mismatched Firebase credentials and security rules.

## Steps to Fix:

### 1. Get Frontend Firebase Configuration
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `tourism-65c71`
3. Click on the gear icon (⚙️) → Project Settings
4. Scroll down to "Your apps" section
5. If you don't have a web app, click "Add app" → Web (</>) icon
6. Register the app with name "CeyLuxe Frontend"
7. Copy the firebaseConfig object values:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "tourism-65c71.firebaseapp.com",
  projectId: "tourism-65c71",
  storageBucket: "tourism-65c71.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id"
};
```

### 2. Update Frontend .env File
Replace the placeholder values in `ceyluxe/.env`:

```env
VITE_FIREBASE_API_KEY=your-api-key-from-step-1
VITE_FIREBASE_AUTH_DOMAIN=tourism-65c71.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tourism-65c71
VITE_FIREBASE_STORAGE_BUCKET=tourism-65c71.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id-from-step-1
VITE_FIREBASE_APP_ID=your-app-id-from-step-1
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id-from-step-1
```

### 3. Update Firestore Security Rules
1. In Firebase Console, go to Firestore Database
2. Click on "Rules" tab
3. For **DEVELOPMENT ONLY**, copy the content from `firestore-dev.rules` (allows all access)
4. For **PRODUCTION**, use the content from `firestore.rules` (secure rules)

**Current Development Rules (copy to Firebase Console):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

5. Click "Publish"

### 4. Initialize Firestore Database
1. In Firebase Console, go to Firestore Database
2. Click "Create database"
3. Choose "Start in test mode" for development
4. Select your preferred location (closest to your users)

### 5. Test the Connection
After completing the above steps:
1. Restart your development servers
2. Check browser console for any remaining errors
3. The permission denied error should be resolved

## Security Notes:
- The development rules (`firestore-dev.rules`) allow unrestricted access - use only for development
- Before going to production, implement proper authentication and use the secure rules (`firestore.rules`)
- Never commit real API keys to version control in production

## Current Status:
✅ Backend Firebase Admin SDK configured
✅ Service account credentials configured
⚠️ Frontend Firebase config needs proper API key
⚠️ Firestore security rules need to be updated