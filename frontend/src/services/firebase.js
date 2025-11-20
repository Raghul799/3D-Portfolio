import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getPerformance } from 'firebase/performance';

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
let app;
let analytics;
let performance;

try {
    app = initializeApp(firebaseConfig);

    // Initialize Analytics (only in production)
    if (import.meta.env.PROD) {
        analytics = getAnalytics(app);
        performance = getPerformance(app);
    }
} catch (error) {
    console.error('Firebase initialization error:', error);
}

export { app, analytics, performance };
