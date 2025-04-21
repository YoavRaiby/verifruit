
import React from 'react';
import * as ReactDOM from 'react-dom';

// Global type declarations
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
  
  interface Window {
    // Add any window properties here
  }
  
  // Add more global interfaces or types as needed
}

// Add Lucide React icon definitions
declare module 'lucide-react' {
  import React from 'react';
  
  export interface LucideProps extends React.SVGAttributes<SVGElement> {
    size?: string | number;
    absoluteStrokeWidth?: boolean;
  }
  
  export type LucideIcon = React.ForwardRefExoticComponent<
    LucideProps & React.RefAttributes<SVGElement>
  >;
  
  // Declare all icons used in the application
  export const Camera: LucideIcon;
  export const UploadIcon: LucideIcon;
  export const RefreshCw: LucideIcon;
  export const ChevronRight: LucideIcon;
  export const Check: LucideIcon;
  export const X: LucideIcon;
  export const AlertTriangle: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const Info: LucideIcon;
  export const Clock: LucideIcon;
  export const BarChart: LucideIcon;
  export const Shuffle: LucideIcon;
  export const AlertCircle: LucideIcon;
  export const Trash2: LucideIcon;
  export const Leaf: LucideIcon;
  export const ShieldAlert: LucideIcon;
  export const LogOut: LucideIcon;
  export const Menu: LucideIcon;
  export const User: LucideIcon;
  export const Instagram: LucideIcon;
  export const ArrowLeft: LucideIcon;
  export const BookOpen: LucideIcon;
  export const Refrigerator: LucideIcon;
  export const ShoppingBag: LucideIcon;
  export const BarChart3: LucideIcon;
  export const Eye: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const Lightbulb: LucideIcon;
  export const LayoutGrid: LucideIcon;
  export const ChevronLeft: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const MoreHorizontal: LucideIcon;
}

// Make React types globally available
declare module 'react' {
  export = React;
}

// Additional type definitions for class-variance-authority
declare module 'class-variance-authority' {
  export type VariantProps<T extends (...args: any) => any> = Parameters<T>[0];
  export function cva(base: string, config: any): any;
}

// This empty export is needed to make this a module
export {};
