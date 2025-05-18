
// Global TypeScript declarations
import 'react';

declare global {
  namespace React {
    // Explicitly extend React's ReactNode type definition to handle JSX.Element properly
    // This ensures all Element types are compatible with ReactNode
    interface ReactElement {
      type: any;
      props: any;
      key: any | null;
    }
  }

  // Add any other global interfaces, types, or values here
  interface Window {
    scanAdded: CustomEvent;
  }
}

// Fix for React Router DOM
declare module 'react-router-dom' {
  export interface LinkProps {
    children?: React.ReactNode;
    to: string;
    className?: string;
    onClick?: () => void;
    [key: string]: any;
  }
  
  // Add RouteProps definition
  export interface RouteProps {
    path?: string;
    element?: React.ReactElement;
    children?: React.ReactNode;
    [key: string]: any;
  }
}

// Fix for PrivateRouteProps
declare module '@/components/auth/PrivateRoute' {
  export interface PrivateRouteProps {
    children: React.ReactNode;
    redirectTo?: string;
  }
}

// Make sure QueryClientProvider accepts children
declare module '@tanstack/react-query' {
  export interface QueryClientProviderProps {
    client: import('@tanstack/react-query').QueryClient;
    children?: React.ReactNode;
  }
}

// Ensure this is treated as a module
export {};
