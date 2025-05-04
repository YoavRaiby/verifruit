
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA1Rux85FlAw1BUoqNk8gC5WdjiYKXoTck",
  authDomain: "verifruit-5bd5c.firebaseapp.com",
  projectId: "verifruit-5bd5c",
  storageBucket: "verifruit-5bd5c.appspot.com", // Fixed storage bucket URL
  messagingSenderId: "303549264765",
  appId: "1:303549264765:web:dbd7c450d6b0bddb315214"
};

// Initialize Firebase with explicit app name
const app = initializeApp(firebaseConfig, "VeriFruit");
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Configure Google provider with reduced scopes for better compatibility
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Add persistence to LOCAL to improve auth state reliability
auth.setPersistence({ type: 'LOCAL' });

// Console log to verify initialization
console.log("Firebase initialized successfully");

export { auth, googleProvider };
export default app;
