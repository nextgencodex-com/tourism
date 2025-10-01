import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

// Check if we have the required Firebase configuration
const requiredFirebaseEnvVars = [
  'FIREBASE_PROJECT_ID',
  'FIREBASE_PRIVATE_KEY',
  'FIREBASE_CLIENT_EMAIL'
];

const missingVars = requiredFirebaseEnvVars.filter(varName => !process.env[varName] || process.env[varName] === 'your-firebase-project-id' || process.env[varName].includes('your-'));

if (missingVars.length > 0) {
  console.warn('⚠️  Firebase Admin SDK not configured properly.');
  console.warn('Missing or default values for:', missingVars.join(', '));
  console.warn('Please update your .env file with proper Firebase Admin SDK credentials.');
  console.warn('Get them from: Firebase Console > Project Settings > Service Accounts > Generate new private key');
  console.warn('The server will continue but Firebase operations will fail until configured properly.');
}

let firebaseDb, firebaseAuth, firebaseStorage;

// Only initialize Firebase if we have proper configuration
if (missingVars.length === 0) {
  const firebaseConfig = {
    type: "service_account",
    project_id: process.env.FIREBASE_PROJECT_ID,
    private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    client_email: process.env.FIREBASE_CLIENT_EMAIL,
    client_id: process.env.FIREBASE_CLIENT_ID,
    auth_uri: process.env.FIREBASE_AUTH_URI || 'https://accounts.google.com/o/oauth2/auth',
    token_uri: process.env.FIREBASE_TOKEN_URI || 'https://oauth2.googleapis.com/token',
    auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL || 'https://www.googleapis.com/oauth2/v1/certs',
    client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL,
  };

  try {
    // Initialize Firebase Admin SDK
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(firebaseConfig),
        storageBucket: `${process.env.FIREBASE_PROJECT_ID}.appspot.com`
      });
    }

    firebaseDb = admin.firestore();
    firebaseAuth = admin.auth();
    firebaseStorage = admin.storage();
    
    console.log('✅ Firebase Admin SDK initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize Firebase Admin SDK:', error.message);
    console.error('Please check your Firebase configuration in .env file');
    
    // Create mock objects as fallback
    firebaseDb = createMockDb();
    firebaseAuth = createMockAuth();
    firebaseStorage = createMockStorage();
  }
} else {
  // Create mock objects to prevent crashes
  console.log('🔧 Creating mock Firebase services (configure .env to enable real Firebase)');
  
  firebaseDb = createMockDb();
  firebaseAuth = createMockAuth();
  firebaseStorage = createMockStorage();
}

// Mock implementations
function createMockDb() {
  return {
    collection: () => ({
      add: async () => ({ id: 'mock-id' }),
      doc: () => ({
        get: async () => ({ exists: false }),
        set: async () => ({}),
        update: async () => ({}),
        delete: async () => ({})
      }),
      where: () => ({
        get: async () => ({ forEach: () => {} })
      }),
      orderBy: () => ({
        get: async () => ({ forEach: () => {} }),
        where: () => ({
          get: async () => ({ forEach: () => {} })
        })
      }),
      get: async () => ({ forEach: () => {} })
    })
  };
}

function createMockAuth() {
  return {
    verifyIdToken: async () => ({ uid: 'mock-uid', email: 'mock@example.com' })
  };
}

function createMockStorage() {
  return {
    bucket: () => ({})
  };
}

export const db = firebaseDb;
export const auth = firebaseAuth;
export const storage = firebaseStorage;

export default admin;