
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, browserLocalPersistence, setPersistence } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Corrected Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA1Rux85FlAw1BUoqNk8gC5WdjiYKXoTck",
  authDomain: "verifruit-5bd5c.firebaseapp.com",
  projectId: "verifruit-5bd5c",
  storageBucket: "verifruit-5bd5c.appspot.com", // Using the correct format for storage bucket
  messagingSenderId: "303549264765",
  appId: "1:303549264765:web:dbd7c450d6b0bddb315214",
  measurementId: "G-TP9ZG38G69"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Setting up local persistence for improved offline experience
setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.error("Firebase persistence error:", error);
});

// Set up Google authentication provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Initialize analytics only in browser environment
let analytics = null;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app);
  } catch (error) {
    console.error("Analytics initialization error:", error);
  }
}

// Connection status tracking
let isFirebaseConnected = false;

// Simple connection check
auth.onAuthStateChanged(() => {
  isFirebaseConnected = true;
}).catch(error => {
  console.error("Firebase connection error:", error);
});

export { auth, googleProvider, analytics, isFirebaseConnected };
export default app;
