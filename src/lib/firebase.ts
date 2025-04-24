
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA1Rux85FlAw1BUoqNk8gC5WdjiYKXoTck",
  authDomain: "verifruit-5bd5c.firebaseapp.com",
  projectId: "verifruit-5bd5c",
  storageBucket: "verifruit-5bd5c.firebasestorage.app",
  messagingSenderId: "303549264765",
  appId: "1:303549264765:web:dbd7c450d6b0bddb315214"
};

// Initialize Firebase with error handling
try {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();

  // Configure Google provider with additional security settings
  googleProvider.setCustomParameters({
    prompt: 'select_account',
    login_hint: 'user@example.com'
  });

  export { auth, googleProvider };
  export default app;
} catch (error) {
  console.error("Firebase initialization error:", error);
  throw error;
}
