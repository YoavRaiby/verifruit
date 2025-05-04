
// Global TypeScript declarations
import React from 'react';
import { LucideProps } from 'lucide-react';

// Fix Badge props
declare module '@/components/ui/badge' {
  export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  }
}

// Ensure jsx is properly recognized
declare namespace JSX {
  interface IntrinsicElements {
    // Ensure all intrinsic elements are recognized
    [elemName: string]: any;
  }
}

// Fix for missing react/jsx-runtime
declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: React.FC;
}

// Add declarations for missing modules
declare module '@tanstack/react-query' {
  export const QueryClientProvider: React.FC<{
    client: any;
    children: React.ReactNode;
  }>;
  export const useQuery: any;
}

declare module 'react-router-dom' {
  export const BrowserRouter: React.FC<{ children: React.ReactNode }>;
  export const Routes: React.FC<{ children: React.ReactNode }>;
  export const Route: React.FC<{
    path: string;
    element: React.ReactNode;
  }>;
  export const Link: React.FC<{
    to: string;
    className?: string;
    children: React.ReactNode;
    [key: string]: any;
  }>;
  export const useNavigate: () => (path: string) => void;
  export const useLocation: () => { pathname: string; search: string; hash: string; state: any };
  export const Navigate: React.FC<{ to: string }>;
}

declare module 'lucide-react' {
  export const ArrowLeft: React.FC<LucideProps>;
  export const Camera: React.FC<LucideProps>;
  export const LogOut: React.FC<LucideProps>;
  export const Menu: React.FC<LucideProps>;
  export const User: React.FC<LucideProps>;
  export const X: React.FC<LucideProps>;
  export const Instagram: React.FC<LucideProps>;
  export const Check: React.FC<LucideProps>;
  export const AlertCircle: React.FC<LucideProps>;
  export const Info: React.FC<LucideProps>;
  export const Trash2: React.FC<LucideProps>;
  export const Leaf: React.FC<LucideProps>;
  export const ShieldAlert: React.FC<LucideProps>;
  export const Clock: React.FC<LucideProps>;
  export const Eye: React.FC<LucideProps>;
  export const ChevronDown: React.FC<LucideProps>;
  export const ChevronUp: React.FC<LucideProps>;
}

declare module 'uuid' {
  export const v4: () => string;
}

