
// Global TypeScript declarations
import 'react';
import 'react-dom';
import 'react-router-dom';
import '@tanstack/react-query';

declare global {
  // Add any global type declarations here
  namespace React {
    // Make sure ReactNode includes React.ReactElement properly
    type ReactNode = 
      | React.ReactElement<any, any>
      | string
      | number
      | boolean
      | null
      | undefined
      | React.ReactNodeArray
      | React.ReactPortal;
    
    type ReactNodeArray = Array<React.ReactNode>;
    
    interface ReactElement<P = any, T extends string | JSXElementConstructor<any> = string | JSXElementConstructor<any>> {
      type: T;
      props: P;
      key: Key | null;
    }
    
    type JSXElementConstructor<P> = (props: P) => ReactElement<any, any> | null;
    type Key = string | number;
  }
  
  namespace JSX {
    interface Element extends React.ReactElement<any, any> {}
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
    [key: string]: any;
  }
  
  // Add RouteProps definition
  export interface RouteProps {
    path?: string;
    element?: React.ReactNode;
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
