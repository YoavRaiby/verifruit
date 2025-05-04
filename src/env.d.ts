
/// <reference types="vite/client" />
/// <reference types="react" />
/// <reference types="react-dom" />
/// <reference types="@tanstack/react-query" />
/// <reference types="react-router-dom" />
/// <reference types="lucide-react" />
/// <reference types="@radix-ui/react-accordion" />
/// <reference types="@radix-ui/react-alert-dialog" />
/// <reference types="@radix-ui/react-aspect-ratio" />
/// <reference types="@radix-ui/react-avatar" />
/// <reference types="class-variance-authority" />
/// <reference types="@radix-ui/react-slot" />
/// <reference types="uuid" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
