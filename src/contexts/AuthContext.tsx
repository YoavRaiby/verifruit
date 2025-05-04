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
import { auth, googleProvider, isFirebaseConnected } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

type AuthContextType = {
  currentUser: User | null;
  loading: boolean;
  networkError: boolean;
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
  const [networkError, setNetworkError] = useState(false);
  const { toast } = useToast();

  // Handle internet connection status
  useEffect(() => {
    const handleOnline = () => {
      setNetworkError(false);
      toast({
        title: "Back Online",
        description: "Your internet connection has been restored.",
      });
    };
    
    const handleOffline = () => {
      setNetworkError(true);
      toast({
        title: "Network Error",
        description: "You are currently offline. Some features may not work properly.",
        variant: "destructive",
      });
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // Check initial online status
    if (!navigator.onLine) {
      setNetworkError(true);
    }
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [toast]);

  // Firebase auth state management
  useEffect(() => {
    // Security headers setup
    const meta = document.createElement('meta');
    meta.httpEquiv = 'X-XSS-Protection';
    meta.content = '1; mode=block';
    document.head.appendChild(meta);

    // Add timeout for Firebase connection
    const connectionTimeout = setTimeout(() => {
      if (!isFirebaseConnected) {
        console.error("Firebase connection timeout");
        setNetworkError(true);
        setLoading(false);
        toast({
          title: "Connection Timeout",
          description: "Unable to connect to the authentication service. Please check your internet connection.",
          variant: "destructive",
        });
      }
    }, 10000); // 10 seconds timeout

    // Auth state listener with error handling
    let unsubscribe = () => {};
    
    try {
      unsubscribe = onAuthStateChanged(
        auth, 
        (user) => {
          clearTimeout(connectionTimeout);
          setCurrentUser(user);
          setLoading(false);
          console.log("Auth state changed, user:", user ? "logged in" : "not logged in");
        },
        (error) => {
          console.error("Auth state change error:", error);
          setLoading(false);
          setNetworkError(true);
          toast({
            title: "Authentication Error",
            description: "There was a problem connecting to the authentication service.",
            variant: "destructive",
          });
        }
      );
    } catch (error) {
      console.error("Auth setup error:", error);
      setLoading(false);
      setNetworkError(true);
      clearTimeout(connectionTimeout);
    }

    return () => {
      clearTimeout(connectionTimeout);
      unsubscribe();
      document.head.removeChild(meta);
    };
  }, [toast]);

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
    if (networkError || !navigator.onLine) {
      toast({
        title: "Network Error",
        description: "You appear to be offline. Please check your internet connection and try again.",
        variant: "destructive",
      });
      throw new Error("Network unavailable");
    }
    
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
      
      let errorMessage = "Failed to create account";
      
      if (!navigator.onLine) {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = "This email is already in use. Please try signing in instead.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Registration Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    if (networkError || !navigator.onLine) {
      toast({
        title: "Network Error",
        description: "You appear to be offline. Please check your internet connection and try again.",
        variant: "destructive",
      });
      throw new Error("Network unavailable");
    }
    
    try {
      console.log("Attempting to sign in with email:", email);
      await signInWithEmailAndPassword(auth, email, password);
      console.log("Sign in successful");
      toast({
        title: "Signed In",
        description: "You have successfully signed in",
      });
    } catch (error: any) {
      console.error("Sign in error:", error);
      
      let errorMessage = "Failed to sign in";
      
      if (!navigator.onLine) {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
        errorMessage = "Invalid email or password. Please try again.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Sign In Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    if (networkError || !navigator.onLine) {
      toast({
        title: "Network Error",
        description: "You appear to be offline. Please check your internet connection and try again.",
        variant: "destructive",
      });
      throw new Error("Network unavailable");
    }
    
    try {
      console.log("Attempting to sign in with Google");
      await signInWithPopup(auth, googleProvider);
      console.log("Google sign in successful");
      toast({
        title: "Signed In",
        description: "You have successfully signed in with Google",
      });
    } catch (error: any) {
      console.error("Google sign in error:", error);
      
      let errorMessage = "Failed to sign in with Google";
      
      if (!navigator.onLine) {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === "auth/unauthorized-domain") {
        errorMessage = "This domain is not authorized for OAuth operations. Try using the email/password method instead.";
      } else if (error.code === "auth/popup-closed-by-user") {
        errorMessage = "Sign in was cancelled. Please try again.";
      } else if (error.code === "auth/popup-blocked") {
        errorMessage = "Pop-up was blocked by your browser. Please allow pop-ups for this site.";
      } else if (error.message) {
        errorMessage = error.message;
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
    if (networkError || !navigator.onLine) {
      toast({
        title: "Network Error",
        description: "You appear to be offline. Please check your internet connection and try again.",
        variant: "destructive",
      });
      throw new Error("Network unavailable");
    }
    
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Password Reset Email Sent",
        description: "Check your inbox for further instructions",
      });
    } catch (error: any) {
      console.error("Reset password error:", error);
      
      let errorMessage = "Failed to send password reset email";
      
      if (!navigator.onLine) {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = "Network error. Please check your internet connection and try again.";
        setNetworkError(true);
      } else if (error.code === 'auth/user-not-found') {
        errorMessage = "No account found with that email address.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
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
    networkError,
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
