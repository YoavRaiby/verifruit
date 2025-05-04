
import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  User, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

type AuthContextType = {
  currentUser: User | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (displayName: string, photoURL?: string) => Promise<void>;
  validatePassword: (password: string) => { isValid: boolean; message: string };
  validateEmail: (email: string) => boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // XSS Protection Headers
    const meta = document.createElement('meta');
    meta.httpEquiv = 'X-XSS-Protection';
    meta.content = '1; mode=block';
    document.head.appendChild(meta);

    // Content Security Policy
    const cspMeta = document.createElement('meta');
    cspMeta.httpEquiv = 'Content-Security-Policy';
    cspMeta.content = "default-src 'self'; script-src 'self'; object-src 'none'; upgrade-insecure-requests;";
    document.head.appendChild(cspMeta);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return () => {
      unsubscribe();
      document.head.removeChild(meta);
      document.head.removeChild(cspMeta);
    };
  }, []);

  // Password validation function
  const validatePassword = (password: string) => {
    const minLength = 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    if (password.length < minLength) {
      return { 
        isValid: false, 
        message: `Password must be at least ${minLength} characters long.` 
      };
    }
    
    if (!hasUppercase || !hasLowercase || !hasNumbers || !hasSpecialChar) {
      return { 
        isValid: false, 
        message: "Password must include uppercase and lowercase letters, numbers, and special characters." 
      };
    }
    
    return { isValid: true, message: "" };
  };
  
  // Email validation 
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const signUp = async (email: string, password: string, displayName?: string) => {
    // Validate email and password before sign up
    if (!validateEmail(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      throw new Error("Invalid email format");
    }
    
    const passwordCheck = validatePassword(password);
    if (!passwordCheck.isValid) {
      toast({
        title: "Weak Password",
        description: passwordCheck.message,
        variant: "destructive",
      });
      throw new Error(passwordCheck.message);
    }
    
    try {
      // Store login attempt in sessionStorage to prevent brute force attacks
      const loginAttempts = JSON.parse(sessionStorage.getItem('loginAttempts') || '[]');
      const now = new Date().getTime();
      
      // Filter attempts from the last hour
      const recentAttempts = loginAttempts.filter((time: number) => now - time < 3600000);
      
      // Check if there are too many attempts
      if (recentAttempts.length >= 5) {
        toast({
          title: "Too Many Attempts",
          description: "Too many sign-up attempts. Please try again later.",
          variant: "destructive",
        });
        throw new Error("Rate limited");
      }
      
      // Add current attempt
      recentAttempts.push(now);
      sessionStorage.setItem('loginAttempts', JSON.stringify(recentAttempts));
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName && userCredential.user) {
        await updateProfile(userCredential.user, { displayName });
      }
      toast({
        title: "Account Created",
        description: "Your account has been successfully created",
      });
    } catch (error: any) {
      console.error("Sign up error:", error);
      const errorMessage = error.message || "Failed to create account";
      toast({
        title: "Registration Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      // Check for network connectivity first
      const online = navigator.onLine;
      if (!online) {
        throw new Error("You appear to be offline. Please check your internet connection.");
      }
      
      // Add a timeout to handle slow connections
      const signInPromise = signInWithEmailAndPassword(auth, email, password);
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("Login request timed out. Please try again.")), 15000); // 15 seconds timeout
      });
      
      await Promise.race([signInPromise, timeoutPromise]);
      
      toast({
        title: "Signed In",
        description: "You have successfully signed in",
      });
    } catch (error: any) {
      console.error("Sign in error:", error);
      
      // Adding more descriptive error handling
      let errorMessage = error.message || "Failed to sign in";
      
      // Handle specific Firebase error codes
      if (error.code === "auth/network-request-failed") {
        errorMessage = "Network connection error. Please check your internet connection and try again.";
      } else if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
        errorMessage = "Invalid email or password.";
      } else if (error.code === "auth/too-many-requests") {
        errorMessage = "Access to this account has been temporarily disabled due to many failed login attempts.";
      } else if (error.code === "auth/user-disabled") {
        errorMessage = "This account has been disabled.";
      } else if (error.code === "auth/invalid-credential") {
        errorMessage = "The provided credentials are invalid.";
      }
      
      toast({
        title: "Sign In Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  // Update Google sign-in with better error handling too
  const signInWithGoogle = async () => {
    try {
      // Check for network connectivity first
      const online = navigator.onLine;
      if (!online) {
        throw new Error("You appear to be offline. Please check your internet connection.");
      }
      
      await signInWithPopup(auth, googleProvider);
      toast({
        title: "Signed In",
        description: "You have successfully signed in with Google",
      });
    } catch (error: any) {
      console.error("Google sign in error:", error);
      let errorMessage = error.message || "Failed to sign in with Google";
      
      // Handle specific unauthorized domain error
      if (error.code === "auth/unauthorized-domain") {
        errorMessage = "This domain is not authorized for OAuth operations. Try using the email/password method instead.";
      } else if (error.code === "auth/popup-closed-by-user") {
        errorMessage = "Sign-in popup was closed before completing. Please try again.";
      } else if (error.code === "auth/cancelled-popup-request") {
        errorMessage = "The authentication request was cancelled. Please try again.";
      } else if (error.code === "auth/network-request-failed") {
        errorMessage = "Network connection error. Please check your internet connection and try again.";
      }
      
      toast({
        title: "Google Sign In Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Signed Out",
        description: "You have been successfully signed out.",
      });
    } catch (error: any) {
      console.error("Sign out error:", error);
      const errorMessage = error.message || "Failed to sign out";
      toast({
        title: "Sign Out Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Password Reset Email Sent",
        description: "Check your inbox for further instructions",
      });
    } catch (error: any) {
      console.error("Reset password error:", error);
      const errorMessage = error.message || "Failed to send password reset email";
      toast({
        title: "Password Reset Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateUserProfile = async (displayName: string, photoURL?: string) => {
    if (!currentUser) {
      toast({
        title: "Error",
        description: "No user is signed in",
        variant: "destructive",
      });
      throw new Error("No user is signed in");
    }
    
    try {
      await updateProfile(currentUser, { displayName, photoURL: photoURL || currentUser.photoURL });
      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated",
      });
    } catch (error: any) {
      console.error("Profile update error:", error);
      const errorMessage = error.message || "Failed to update profile";
      toast({
        title: "Profile Update Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const value = {
    currentUser,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    logout,
    resetPassword,
    updateUserProfile,
    validatePassword,
    validateEmail
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
