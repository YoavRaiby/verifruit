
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

// Firebase rejects with FirebaseError (an Error with a code); fall back to a friendly message.
const errorMessageOf = (error: unknown, fallback: string) =>
  error instanceof Error && error.message ? error.message : fallback;


type AuthContextType = {
  currentUser: User | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (displayName: string, photoURL?: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signUp = async (email: string, password: string, displayName?: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName && userCredential.user) {
        await updateProfile(userCredential.user, { displayName });
      }
      toast({
        title: "Account Created",
        description: "Your account has been successfully created",
      });
    } catch (error: unknown) {
      console.error("Sign up error:", error);
      const errorMessage = errorMessageOf(error, "Failed to create account");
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
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Signed In",
        description: "You have successfully signed in",
      });
    } catch (error: unknown) {
      console.error("Sign in error:", error);
      const errorMessage = errorMessageOf(error, "Failed to sign in");
      toast({
        title: "Sign In Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast({
        title: "Signed In",
        description: "You have successfully signed in with Google",
      });
    } catch (error: unknown) {
      console.error("Google sign in error:", error);
      let errorMessage = errorMessageOf(error, "Failed to sign in with Google");
      
      // Handle the common unauthorized domain error
      if ((error as { code?: string }).code === "auth/unauthorized-domain") {
        errorMessage = "This domain is not authorized for OAuth operations. Try using the email/password method instead.";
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
    } catch (error: unknown) {
      console.error("Sign out error:", error);
      const errorMessage = errorMessageOf(error, "Failed to sign out");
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
    } catch (error: unknown) {
      console.error("Reset password error:", error);
      const errorMessage = errorMessageOf(error, "Failed to send password reset email");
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
    } catch (error: unknown) {
      console.error("Profile update error:", error);
      const errorMessage = errorMessageOf(error, "Failed to update profile");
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
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
