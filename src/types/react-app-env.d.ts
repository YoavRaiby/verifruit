
/// <reference types="react" />
/// <reference types="react-dom" />

declare namespace React {
  interface FunctionComponent<P = {}> {
    (props: P, context?: any): React.ReactElement<any, any> | null;
    propTypes?: React.WeakValidationMap<P>;
    contextTypes?: React.ValidationMap<any>;
    defaultProps?: Partial<P>;
    displayName?: string;
  }

  // Fix ReactNode definition
  type ReactNode = 
    | ReactElement
    | string
    | number
    | boolean
    | null
    | undefined
    | ReactNodeArray;
  
  interface ReactNodeArray extends Array<ReactNode> {}
  
  interface ReactElement<P = any, T extends string | JSXElementConstructor<any> = string | JSXElementConstructor<any>> {
    type: T;
    props: P;
    key: Key | null;
  }
  
  type JSXElementConstructor<P> = (props: P) => ReactElement<any, any> | null;
  type Key = string | number;
}

// Private route props definition
interface PrivateRouteProps {
  children: React.ReactNode;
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
  export const BrowserRouter: React.FC<{children: React.ReactNode}>;
  export const Routes: React.FC<{children: React.ReactNode}>;
  export const Route: React.FC<{path: string, element: React.ReactNode}>;
  export function useNavigate(): (path: string) => void;
  export function useLocation(): {pathname: string, search: string, hash: string, state: any};
}

// Add TanStack Query types
declare module '@tanstack/react-query' {
  export interface QueryClientProviderProps {
    client: any;
    children: React.ReactNode;
  }
  
  export const QueryClientProvider: React.FC<QueryClientProviderProps>;
}

// Add TooltipProvider types
declare module '@radix-ui/react-tooltip' {
  export interface TooltipProviderProps {
    children: React.ReactNode;
    [key: string]: any;
  }
  
  export const TooltipProvider: React.FC<TooltipProviderProps>;
}

// Add AuthProvider types
declare module '@/contexts/AuthContext' {
  export interface AuthProviderProps {
    children: React.ReactNode;
  }
  
  export const AuthProvider: React.FC<AuthProviderProps>;
}

export {};
