
/// <reference types="vite/client" />
/// <reference types="react" />
/// <reference types="react/jsx-runtime" />
/// <reference types="react-dom" />
/// <reference types="react-router-dom" />
/// <reference types="@tanstack/react-query" />
/// <reference types="lucide-react" />
/// <reference types="uuid" />
/// <reference types="@radix-ui/react-slot" />
/// <reference types="@radix-ui/react-accordion" />
/// <reference types="@radix-ui/react-alert-dialog" />
/// <reference types="@radix-ui/react-aspect-ratio" />
/// <reference types="@radix-ui/react-avatar" />
/// <reference types="class-variance-authority" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  // add more env variables as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Ensure proper React types are available
declare module 'react' {
  // Add any missing React type declarations here if needed
}

declare module 'lucide-react' {
  // Ensure Fruit icon is declared if it's missing
  export const Fruit: React.FC<React.SVGProps<SVGSVGElement>>;
}
