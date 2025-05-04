
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, browserLocalPersistence, setPersistence } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA1Rux85FlAw1BUoqNk8gC5WdjiYKXoTck",
  authDomain: "verifruit-5bd5c.firebaseapp.com",
  projectId: "verifruit-5bd5c",
  storageBucket: "verifruit-5bd5c.appspot.com", // Fixed storage bucket URL format
  messagingSenderId: "303549264765",
  appId: "1:303549264765:web:dbd7c450d6b0bddb315214",
  measurementId: "G-TP9ZG38G69"
};

// Initialize Firebase with offline capabilities
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Configure for offline operation with graceful error handling
auth.useDeviceLanguage();

// Configure Google provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Set persistence to local with error handling
setPersistence(auth, browserLocalPersistence)
  .catch((error) => {
    console.error("Firebase persistence error:", error);
  });

// Initialize analytics in browser environment only
let analytics = null;
try {
  if (typeof window !== 'undefined') {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.error("Analytics initialization error:", error);
}

// Add connection status checking
let isFirebaseConnected = false;
try {
  // Simple connection check
  auth.onAuthStateChanged(() => {
    isFirebaseConnected = true;
  });
} catch (error) {
  console.error("Firebase connection error:", error);
}

export { auth, googleProvider, analytics, isFirebaseConnected };
export default app;
