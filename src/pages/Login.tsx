
import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import FruitAnimation from "@/components/ui/FruitAnimation";
import { Lock, WifiOff } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const { signIn, signInWithGoogle, validateEmail, networkError } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check for network status on component load
  useEffect(() => {
    const checkNetwork = () => {
      if (!navigator.onLine) {
        toast({
          title: "Network Issue",
          description: "You appear to be offline. Please check your internet connection.",
          variant: "destructive",
        });
      }
    };
    
    checkNetwork();
    window.addEventListener('online', checkNetwork);
    window.addEventListener('offline', checkNetwork);
    
    return () => {
      window.removeEventListener('online', checkNetwork);
      window.removeEventListener('offline', checkNetwork);
    };
  }, [toast]);

  useEffect(() => {
    const attemptsData = localStorage.getItem("loginAttempts");
    if (attemptsData) {
      const { attempts, timestamp } = JSON.parse(attemptsData);
      const now = new Date().getTime();
      
      if (now - timestamp > 1800000) {
        localStorage.removeItem("loginAttempts");
        setLoginAttempts(0);
      } else {
        setLoginAttempts(attempts);
      }
    }
  }, []);

  const updateLoginAttempts = () => {
    const attempts = loginAttempts + 1;
    setLoginAttempts(attempts);
    
    localStorage.setItem(
      "loginAttempts",
      JSON.stringify({
        attempts,
        timestamp: new Date().getTime()
      })
    );
    
    return attempts;
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (loginAttempts >= 5) {
      toast({
        title: "Too Many Attempts",
        description: "Too many login attempts. Please try again later or reset your password.",
        variant: "destructive",
      });
      return;
    }
    
    if (!navigator.onLine) {
      toast({
        title: "No Internet Connection",
        description: "You appear to be offline. Please check your internet connection and try again.",
        variant: "destructive",
      });
      return;
    }
    
    const sanitizedEmail = email.trim();
    
    if (!sanitizedEmail || !password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    
    if (!validateEmail(sanitizedEmail)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      updateLoginAttempts();
      return;
    }
    
    try {
      setIsLoading(true);
      console.log("Attempting to sign in with email:", sanitizedEmail);
      
      await signIn(sanitizedEmail, password);
      
      localStorage.removeItem("loginAttempts");
      
      const intendedPath = sessionStorage.getItem("intendedPath") || "/";
      navigate(intendedPath);
      
      toast({
        title: "Welcome back!",
        description: "You've successfully logged in",
      });
    } catch (error: any) {
      console.error("Sign in error:", error);
      
      const attempts = updateLoginAttempts();
      
      let errorMessage = "Failed to sign in";
      if (error.code === 'auth/network-request-failed') {
        errorMessage = "Network error. Please check your internet connection and try again.";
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
      
      if (attempts >= 5) {
        toast({
          title: "Account Locked",
          description: "Too many failed login attempts. Please try again in 30 minutes or reset your password.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!navigator.onLine) {
      toast({
        title: "No Internet Connection",
        description: "You appear to be offline. Please check your internet connection and try again.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      setIsLoading(true);
      console.log("Attempting to sign in with Google");
      
      await signInWithGoogle();
      
      const intendedPath = sessionStorage.getItem("intendedPath") || "/";
      navigate(intendedPath);
      
      toast({
        title: "Welcome!",
        description: "You've successfully logged in with Google",
      });
    } catch (error: any) {
      console.error("Google sign in error:", error);
      
      let errorMessage = "Failed to sign in with Google";
      if (error.code === 'auth/network-request-failed') {
        errorMessage = "Network error. Please check your internet connection and try again.";
      } else if (error.code === "auth/popup-blocked") {
        errorMessage = "Pop-up was blocked by your browser. Please allow pop-ups for this site.";
      } else if (error.code === "auth/popup-closed-by-user") {
        errorMessage = "Sign in was cancelled. Please try again.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Google Sign In Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (networkError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md text-center">
          <div className="flex justify-center mb-4">
            <WifiOff className="h-12 w-12 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Network Error</h2>
          <p className="text-gray-600 mb-6">
            Unable to connect to the authentication service. Please check your internet connection and try again.
          </p>
          <Button 
            onClick={() => window.location.reload()} 
            className="w-full"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-green-50 to-green-100 p-10 items-center justify-center">
        <div className="max-w-md">
          <h1 className="text-4xl font-bold mb-6 text-primary">Welcome to VeriFruit</h1>
          <p className="text-gray-600 mb-8">
            The smart way to identify and manage your produce freshness. Sign in to continue your
            journey to reducing food waste and enjoying fresher fruits and vegetables.
          </p>
          <div className="relative h-64 w-full">
            <FruitAnimation />
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-2">
              Sign in to your account to continue
            </p>
          </div>

          {loginAttempts >= 5 ? (
            <div className="bg-red-50 border border-red-200 p-6 rounded-md">
              <div className="flex items-center justify-center text-red-600 mb-4">
                <Lock className="h-8 w-8" />
              </div>
              <h3 className="font-medium text-center text-lg mb-2">Account Temporarily Locked</h3>
              <p className="text-center text-gray-600 mb-4">
                Too many failed login attempts. Please wait 30 minutes or reset your password.
              </p>
              <Link to="/forgot-password" className="w-full block">
                <Button variant="outline" className="w-full">
                  Reset Password
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleEmailLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    aria-autocomplete="both"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link
                      to="/forgot-password"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
                    Signing in...
                  </span>
                ) : (
                  "Sign in"
                )}
              </Button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full flex items-center justify-center gap-2"
                onClick={handleGoogleLogin}
                disabled={isLoading}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                    <path
                      fill="#4285F4"
                      d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"
                    />
                    <path
                      fill="#34A853"
                      d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"
                    />
                  </g>
                </svg>
                Sign in with Google
              </Button>
            </form>
          )}

          <div className="text-center pt-4">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary font-medium hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
