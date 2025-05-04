
import * as React from "react";

const MOBILE_BREAKPOINT = 640; // Changed from 768 to 640 to match Tailwind's 'sm' breakpoint

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    // Initial check
    const checkMobile = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    // Run once on mount
    checkMobile();

    // Set up event listener
    window.addEventListener("resize", checkMobile);
    
    // Clean up
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile === undefined ? true : isMobile; // Default to true if undefined (for SSR)
}
