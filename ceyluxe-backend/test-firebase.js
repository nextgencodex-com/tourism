import dotenv from 'dotenv';
import admin from 'firebase-admin';

// Load environment variables
dotenv.config();

console.log('🧪 Testing Firebase Connection...');
console.log('Project ID:', process.env.FIREBASE_PROJECT_ID);

const firebaseConfig = {
  type: "service_account",
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
  client_id: process.env.FIREBASE_CLIENT_ID,
  auth_uri: process.env.FIREBASE_AUTH_URI,
  token_uri: process.env.FIREBASE_TOKEN_URI,
  auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
  client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL,
};

try {
  // Initialize Firebase Admin SDK
  admin.initializeApp({
    credential: admin.credential.cert(firebaseConfig),
    storageBucket: `${process.env.FIREBASE_PROJECT_ID}.appspot.com`
  });

  const db = admin.firestore();
  
  console.log('✅ Firebase Admin SDK initialized successfully');
  
  // Test database access
  const testDoc = await db.collection('test').doc('connection').set({
    message: 'Database connection successful!',
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
    test: true
  });
  
  console.log('✅ Database write test successful');
  
  // Test database read
  const testRead = await db.collection('test').doc('connection').get();
  if (testRead.exists) {
    console.log('✅ Database read test successful');
    console.log('📄 Test document data:', testRead.data());
  }
  
  // Clean up test document
  await db.collection('test').doc('connection').delete();
  console.log('🧹 Test document cleaned up');
  
  console.log('🎉 Firebase connection test completed successfully!');
  
} catch (error) {
  console.error('❌ Firebase connection failed:', error.message);
  console.error('Full error:', error);
}

process.exit(0);