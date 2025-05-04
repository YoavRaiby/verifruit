
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Firebase configuration directly from the Firebase console
const firebaseConfig = {
  apiKey: "AIzaSyA1Rux85FlAw1BUoqNk8gC5WdjiYKXoTck",
  authDomain: "verifruit-5bd5c.firebaseapp.com",
  projectId: "verifruit-5bd5c",
  storageBucket: "verifruit-5bd5c.firebasestorage.app",
  messagingSenderId: "303549264765",
  appId: "1:303549264765:web:dbd7c450d6b0bddb315214",
  measurementId: "G-TP9ZG38G69"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
let analytics = null;

// Configure Google provider
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Set persistence to LOCAL
try {
  setPersistence(auth, browserLocalPersistence);
} catch (error) {
  console.error("Authentication persistence error:", error);
}

// Initialize analytics in browser environment only
try {
  if (typeof window !== 'undefined') {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.error("Analytics initialization error:", error);
}

export { auth, googleProvider };
export default app;
