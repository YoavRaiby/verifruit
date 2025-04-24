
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

declare module 'firebase/app' {
  interface FirebaseOptions {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
  }
}

declare module 'firebase/auth' {
  interface User {
    displayName: string | null;
    email: string | null;
    photoURL: string | null;
    emailVerified: boolean;
    uid: string;
  }
}
