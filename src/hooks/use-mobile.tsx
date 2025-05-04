
import * as React from "react";

const MOBILE_BREAKPOINT = 640; // Matches Tailwind's 'sm' breakpoint

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(() => {
    // Check if window is defined (to prevent SSR issues)
    if (typeof window !== "undefined") {
      return window.innerWidth < MOBILE_BREAKPOINT;
    }
    // Default to true if SSR
    return true;
  });

  React.useEffect(() => {
    // Skip if window is undefined
    if (typeof window === "undefined") return;
    
    // Handler to call on window resize
    function handleResize() {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    }
    
    // Add event listener
    window.addEventListener("resize", handleResize);
    
    // Call handler right away so state gets updated with initial window size
    handleResize();
    
    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty array ensures effect runs only on mount and unmount

  return isMobile;
}
