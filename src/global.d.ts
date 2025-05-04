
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

// Fix missing module declarations
declare module '@tanstack/react-query' {
  export const QueryClientProvider: any;
  export const useQuery: any;
}

declare module 'react-router-dom' {
  export const BrowserRouter: any;
  export const Routes: any;
  export const Route: any;
  export const Link: any;
  export const useNavigate: any;
  export const useLocation: any;
  export const Navigate: any;
}

declare module 'lucide-react' {
  export const Icon: any;
  // Add other Lucide icons as needed
}

declare module 'uuid' {
  export const v4: () => string;
}
