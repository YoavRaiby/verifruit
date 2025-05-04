
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, browserLocalPersistence, setPersistence } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA1Rux85FlAw1BUoqNk8gC5WdjiYKXoTck",
  authDomain: "verifruit-5bd5c.firebaseapp.com",
  projectId: "verifruit-5bd5c",
  storageBucket: "verifruit-5bd5c.appspot.com", // Corrected storage bucket URL
  messagingSenderId: "303549264765",
  appId: "1:303549264765:web:dbd7c450d6b0bddb315214",
  measurementId: "G-TP9ZG38G69"
};

// Initialize Firebase with a name for better debugging
const app = initializeApp(firebaseConfig, "verifruit-app");
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
let analytics = null;

// Set persistence to local
setPersistence(auth, browserLocalPersistence)
  .catch((error) => {
    console.error("Firebase persistence error:", error);
  });

// Initialize analytics in browser environment only
try {
  if (typeof window !== 'undefined') {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.error("Analytics initialization error:", error);
}

// Configure Google provider with more limited scope for better compatibility
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

export { auth, googleProvider, analytics };
export default app;
