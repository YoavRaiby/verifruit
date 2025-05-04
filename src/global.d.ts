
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

// Add missing module declarations
declare module 'react-router-dom';
declare module '@tanstack/react-query';
declare module 'lucide-react';
declare module '@radix-ui/react-accordion';
declare module '@radix-ui/react-alert-dialog';
declare module '@radix-ui/react-aspect-ratio';
declare module '@radix-ui/react-avatar';
declare module '@radix-ui/react-slot';
declare module 'class-variance-authority';
declare module 'uuid';
