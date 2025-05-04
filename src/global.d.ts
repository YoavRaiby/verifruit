
// Global TypeScript declarations
import React from 'react';
import { LucideProps } from 'lucide-react';
import { 
  AccordionItemProps, 
  AccordionTriggerProps, 
  AccordionHeaderProps,
  AccordionContentProps,
  AlertDialogOverlayProps,
  AlertDialogTitleProps,
  AlertDialogDescriptionProps,
  AlertDialogActionProps,
  AlertDialogCancelProps,
  AvatarProps,
  AvatarImageProps,
  AvatarFallbackProps,
  DropdownMenuTriggerProps,
  DropdownMenuItemProps,
  TooltipTriggerProps
} from '@radix-ui/react-primitive';

// Fix Badge props
declare module '@/components/ui/badge' {
  export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  }
}

// Extend Radix UI component types to include children and className
declare module '@radix-ui/react-accordion' {
  interface AccordionItemProps {
    className?: string;
    children?: React.ReactNode;
  }
  
  interface AccordionTriggerProps {
    className?: string;
    children?: React.ReactNode;
  }
  
  interface AccordionContentProps {
    className?: string;
    children?: React.ReactNode;
  }
}

declare module '@radix-ui/react-alert-dialog' {
  interface AlertDialogOverlayProps {
    className?: string;
    children?: React.ReactNode;
  }
  
  interface AlertDialogTitleProps {
    className?: string;
    children?: React.ReactNode;
  }
  
  interface AlertDialogDescriptionProps {
    className?: string;
    children?: React.ReactNode;
  }
  
  interface AlertDialogActionProps {
    className?: string;
    children?: React.ReactNode;
  }
  
  interface AlertDialogCancelProps {
    className?: string;
    children?: React.ReactNode;
  }
}

declare module '@radix-ui/react-avatar' {
  interface AvatarProps {
    className?: string;
    children?: React.ReactNode;
  }
  
  interface AvatarImageProps {
    src?: string;
    alt?: string;
    className?: string;
  }
  
  interface AvatarFallbackProps {
    className?: string;
    children?: React.ReactNode;
  }
}

declare module '@radix-ui/react-dropdown-menu' {
  interface DropdownMenuTriggerProps {
    children?: React.ReactNode;
    asChild?: boolean;
  }
  
  interface DropdownMenuItemProps {
    children?: React.ReactNode;
    asChild?: boolean;
  }
}

declare module '@radix-ui/react-tooltip' {
  interface TooltipTriggerProps {
    children?: React.ReactNode;
    asChild?: boolean;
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
