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

declare module 'react' {
  import React from 'react';
  export = React;
  export default React;
  
  export interface CSSProperties {
    [key: `--${string}`]: string | number;
  }
}

declare module '@radix-ui/react-slot';
declare module '@radix-ui/react-accordion';
declare module '@radix-ui/react-alert-dialog';
declare module '@radix-ui/react-aspect-ratio';
declare module '@radix-ui/react-avatar';
declare module 'class-variance-authority';
