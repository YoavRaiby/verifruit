
import * as React from "react";

const MOBILE_BREAKPOINT = 640; // Matched to Tailwind's 'sm' breakpoint

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(() => {
    // Initialize based on window width if in browser environment
    if (typeof window !== 'undefined') {
      return window.innerWidth < MOBILE_BREAKPOINT;
    }
    return true; // Default to true for SSR
  });

  React.useEffect(() => {
    // Skip effect if not in browser environment
    if (typeof window === 'undefined') return;

    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    // Set up event listener
    window.addEventListener("resize", checkMobile);
    
    // Clean up
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}
