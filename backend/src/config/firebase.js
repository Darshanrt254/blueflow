import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';

dotenv.config();

let firebaseApp;

try {
    // Check if service account JSON file path is provided
    if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
        const serviceAccount = JSON.parse(
            readFileSync(process.env.FIREBASE_SERVICE_ACCOUNT_PATH, 'utf8')
        );

        firebaseApp = admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
    } else {
        // Use individual environment variables
        const serviceAccount = {
            projectId: process.env.FIREBASE_PROJECT_ID,
            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        };

        firebaseApp = admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
    }

    console.log('✓ Firebase Admin SDK initialized');
} catch (error) {
    console.error('❌ Firebase initialization error:', error.message);
    console.warn('⚠️  Firebase features will not be available. Please configure Firebase credentials in .env');
}

export const auth = firebaseApp ? admin.auth() : {
    createUser: async () => { throw new Error('Firebase not initialized'); },
    getUser: async () => { throw new Error('Firebase not initialized'); },
    verifyIdToken: async () => { throw new Error('Firebase not initialized'); }
};
export default firebaseApp;
