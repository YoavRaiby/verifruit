
// Global TypeScript declarations

declare global {
  // Add any global type declarations here
  namespace React {
    // Proper definition for ReactNode
    type ReactNode = 
      | React.ReactElement
      | string
      | number
      | boolean
      | null
      | undefined
      | React.ReactNodeArray;
    
    interface ReactNodeArray extends Array<ReactNode> {}
    
    interface ReactElement<P = any, T extends string | JSXElementConstructor<any> = string | JSXElementConstructor<any>> {
      type: T;
      props: P;
      key: Key | null;
    }
    
    type JSXElementConstructor<P> = (props: P) => ReactElement<any, any> | null;
    type Key = string | number;
  }
  
  // Define private route props
  interface PrivateRouteProps {
    children: React.ReactNode;
  }
}

// Add React Router DOM types
declare module 'react-router-dom' {
  export interface LinkProps {
    to: string;
    children?: React.ReactNode;
    className?: string;
    [key: string]: any;
  }
  
  export const Link: React.FC<LinkProps>;
}

// Ensure this is treated as a module
export {};
