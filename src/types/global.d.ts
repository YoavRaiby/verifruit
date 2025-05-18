
import React from 'react';

declare global {
  namespace React {
    interface ReactElement {
      type: any;
      props: any;
      key: any;
    }
  }
}

// This is needed to make TypeScript recognize JSX
declare global {
  namespace JSX {
    interface Element extends React.ReactElement {}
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
}

// Fix for PrivateRouteProps
declare module '@/components/auth/PrivateRoute' {
  export interface PrivateRouteProps {
    children: React.ReactNode;
  }
}
