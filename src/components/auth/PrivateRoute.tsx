
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";

type PrivateRouteProps = {
  children: React.ReactNode;
  redirectTo?: string;
};

const PrivateRoute = ({ children, redirectTo = "/login" }: PrivateRouteProps) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    // Return a loading state while checking auth
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to={redirectTo} />;
  }

  return <>{children}</>;
};

export default PrivateRoute;
