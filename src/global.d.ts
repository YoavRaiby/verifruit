
import * as React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

// Fix for React types
declare module 'react' {
  interface ReactElement {
    type: any;
    props: any;
    key: any;
  }
}

// Fix specific to react-router-dom
declare module 'react-router-dom' {
  interface LinkProps {
    to: string;
    children?: React.ReactNode;
    className?: string;
    [key: string]: any;
  }
}

// Fix for Route component
declare module 'react-router-dom' {
  export interface RouteProps {
    path?: string;
    element?: React.ReactNode;
    children?: React.ReactNode;
  }
}
