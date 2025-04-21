
// Global type declarations
import * as React from 'react';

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

// This empty export is needed to make this a module
export {};
