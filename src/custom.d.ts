
declare module '*.svg' {
  import * as React from 'react';
  export const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.json' {
  const content: any;
  export default content;
}

declare module 'lovable-tagger' {
  export function componentTagger(): any;
}

// Fix for React imports
declare module 'react' {
  import React = require('react');
  export = React;
  export as namespace React;
}

declare module '@radix-ui/react-slot';
declare module '@radix-ui/react-accordion';
declare module '@radix-ui/react-alert-dialog';
declare module '@radix-ui/react-aspect-ratio';
declare module '@radix-ui/react-avatar';

// Fix for class-variance-authority
declare module 'class-variance-authority' {
  export function cva(base: string, config?: any): any;
  export type VariantProps<T extends (...args: any) => any> = Parameters<T>[0];
}
