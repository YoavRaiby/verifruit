
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

type PrivateRouteProps = {
  children: React.ReactNode;
  redirectTo?: string;
  requireVerification?: boolean;
};

const PrivateRoute = ({ 
  children, 
  redirectTo = "/login", 
  requireVerification = false 
}: PrivateRouteProps) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();
  const { toast } = useToast();

  // Anti-CSRF token management
  useEffect(() => {
    // Generate CSRF token on route change
    if (currentUser) {
      const csrfToken = Math.random().toString(36).substring(2);
      sessionStorage.setItem("csrfToken", csrfToken);
      
      // Store last active time for session management
      sessionStorage.setItem("lastActive", Date.now().toString());
      
      // Check session timeout (30 minutes)
      const checkSessionTimeout = () => {
        const lastActive = sessionStorage.getItem("lastActive");
        if (lastActive) {
          const now = Date.now();
          const timeDiff = now - parseInt(lastActive, 10);
          
          // If inactive for 30 minutes, log out
          if (timeDiff > 1800000) { // 30 minutes
            toast({
              title: "Session Expired",
              description: "Your session has expired. Please log in again.",
            });
            window.location.href = "/login";
          } else {
            // Update last active time
            sessionStorage.setItem("lastActive", now.toString());
          }
        }
      };
      
      // Run check every minute
      const interval = setInterval(checkSessionTimeout, 60000);
      return () => clearInterval(interval);
    }
  }, [currentUser, location.pathname, toast]);

  if (loading) {
    // Return a loading state while checking auth
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!currentUser) {
    // Store the attempted URL for redirecting after login
    sessionStorage.setItem("intendedPath", location.pathname);
    return <Navigate to={redirectTo} />;
  }

  if (requireVerification && !currentUser.emailVerified) {
    toast({
      title: "Verification Required",
      description: "Please verify your email before accessing this page.",
      variant: "destructive",
    });
    return <Navigate to="/verify-email" />;
  }

  return <>{children}</>;
};

export default PrivateRoute;
