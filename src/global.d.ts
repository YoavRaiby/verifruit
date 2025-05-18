
// Global TypeScript declarations

declare global {
  // Add any global type declarations here
  
  // Define private route props
  interface PrivateRouteProps {
    children: React.ReactNode;
    redirectTo?: string;
  }
}

// Ensure this is treated as a module
export {};
