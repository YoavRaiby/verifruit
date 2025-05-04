
/// <reference types="react" />
/// <reference types="react-dom" />

declare namespace React {
  interface FunctionComponent<P = {}> {
    (props: P, context?: any): React.ReactNode;
    propTypes?: React.WeakValidationMap<P>;
    contextTypes?: React.ValidationMap<any>;
    defaultProps?: Partial<P>;
    displayName?: string;
  }

  interface RefAttributes<T> extends Attributes {
    ref?: React.Ref<T>;
  }
}

declare module 'react/jsx-runtime' {
  export namespace JSX {
    interface Element {}
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare module '@tanstack/react-query' {
  export interface QueryClientConfig {}
  export class QueryClient {
    constructor(config?: QueryClientConfig);
  }
  export function QueryClientProvider(props: {
    client: QueryClient;
    children: React.ReactNode;
  }): JSX.Element;
  export function useQuery(options: {
    queryKey: unknown[];
    queryFn: () => Promise<any>;
    [key: string]: any;
  }): {
    data: any;
    isLoading: boolean;
    error: any;
    [key: string]: any;
  };
}

declare module 'react-router-dom' {
  export function BrowserRouter(props: {
    children: React.ReactNode;
  }): JSX.Element;
  export function Routes(props: {
    children: React.ReactNode;
  }): JSX.Element;
  export function Route(props: {
    path: string;
    element: React.ReactNode;
  }): JSX.Element;
  export function Navigate(props: { to: string }): JSX.Element;
  export function Link(props: {
    to: string;
    children: React.ReactNode;
    className?: string;
    [key: string]: any;
  }): JSX.Element;
  export function useNavigate(): (path: string) => void;
  export function useLocation(): { pathname: string; search: string; hash: string; state: any };
  export function useParams<T = {}>(): T;
}

declare module 'lucide-react' {
  interface IconProps {
    color?: string;
    size?: number | string;
    strokeWidth?: number;
    className?: string;
    onClick?: () => void;
    [key: string]: any;
  }
  
  export const ArrowLeft: React.FC<IconProps>;
  export const ChevronDown: React.FC<IconProps>;
  export const ChevronRight: React.FC<IconProps>;
  export const ChevronLeft: React.FC<IconProps>;
  export const Clock: React.FC<IconProps>;
  export const Eye: React.FC<IconProps>;
  export const Trash2: React.FC<IconProps>;
  export const MoreHorizontal: React.FC<IconProps>;
  // Add any other icons you're using
}

declare module 'uuid' {
  export function v4(): string;
}

declare module 'next-themes' {
  export function useTheme(): {
    theme: string;
    setTheme: (theme: string) => void;
    systemTheme: string;
  };
}

declare module '@radix-ui/react-slot' {
  export interface SlotProps {
    children?: React.ReactNode;
  }
  export const Slot: React.FC<SlotProps>;
}

declare module '@radix-ui/react-aspect-ratio' {
  export const Root: React.FC<{ ratio?: number; children?: React.ReactNode }>;
}

declare module '@radix-ui/react-avatar' {
  export const Root: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Image: React.FC<React.ImgHTMLAttributes<HTMLImageElement>>;
  export const Fallback: React.FC<React.HTMLAttributes<HTMLSpanElement>>;
}

declare module '@radix-ui/react-accordion' {
  export const Root: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Item: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Header: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Trigger: React.FC<React.HTMLAttributes<HTMLButtonElement>>;
  export const Content: React.FC<React.HTMLAttributes<HTMLDivElement>>;
}

declare module '@radix-ui/react-alert-dialog' {
  export const Root: React.FC<{ children: React.ReactNode }>;
  export const Trigger: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>>;
  export const Portal: React.FC<{ children: React.ReactNode }>;
  export const Overlay: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Content: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Title: React.FC<React.HTMLAttributes<HTMLHeadingElement>>;
  export const Description: React.FC<React.HTMLAttributes<HTMLParagraphElement>>;
  export const Action: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>>;
  export const Cancel: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>>;
}

declare module 'class-variance-authority' {
  export function cva(base: string, config: any): (...args: any[]) => string;
  export type VariantProps<T> = Record<string, any>;
}

declare module 'sonner' {
  export interface ToasterProps {
    theme?: string;
    className?: string;
    toastOptions?: {
      classNames?: Record<string, string>;
    };
    [key: string]: any;
  }
  export const Toaster: React.FC<ToasterProps>;
}
