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
  readonly VITE_APP_TITLE: string;
  // add more env variables as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Ensure React types are properly defined
declare namespace React {
  type FC<P = {}> = FunctionComponent<P>;
  interface FunctionComponent<P = {}> {
    (props: P, context?: any): ReactElement<any, any> | null;
    propTypes?: WeakValidationMap<P> | undefined;
    contextTypes?: ValidationMap<any> | undefined;
    defaultProps?: Partial<P> | undefined;
    displayName?: string | undefined;
  }
  
  type ReactNode = 
    | ReactElement 
    | string 
    | number 
    | ReactFragment 
    | ReactPortal 
    | boolean 
    | null 
    | undefined;
  
  interface ReactElement<P = any, T extends string | JSXElementConstructor<any> = string | JSXElementConstructor<any>> {
    type: T;
    props: P;
    key: Key | null;
  }
  
  type Key = string | number;
  
  type JSXElementConstructor<P> =
    | ((props: P) => ReactElement<any, any> | null)
    | (new (props: P) => Component<any, any>);
  
  interface Component<P = {}, S = {}> {
    props: Readonly<P>;
    state: Readonly<S>;
    context: any;
    setState<K extends keyof S>(
      state: ((prevState: Readonly<S>, props: Readonly<P>) => (Pick<S, K> | S | null)) | (Pick<S, K> | S | null),
      callback?: () => void
    ): void;
    forceUpdate(callback?: () => void): void;
    render(): ReactNode;
  }
  
  interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    // Standard HTML Attributes
    class?: string;
    className?: string;
    id?: string;
    role?: string;
    style?: CSSProperties;
    tabIndex?: number;
    // Add other HTML attributes as needed
  }
  
  interface CSSProperties extends Object {
    [key: string]: any;
  }
  
  interface AriaAttributes {
    // Add ARIA attributes as needed
  }
  
  interface DOMAttributes<T> {
    children?: ReactNode;
    onClick?: (event: MouseEvent<T>) => void;
    // Add other DOM event handlers as needed
  }
  
  interface MouseEvent<T> {
    target: EventTarget & T;
    // Add other properties as needed
  }

  interface EventTarget {}
  
  interface SVGAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    // Add SVG attributes as needed
  }
  
  interface ChangeEvent<T> {
    target: EventTarget & T;
    // Add other properties as needed
  }
  
  interface FormEvent<T> {
    target: EventTarget & T;
    // Add other properties as needed
  }
  
  interface KeyboardEvent<T> {
    target: EventTarget & T;
    key: string;
    // Add other properties as needed
  }
  
  type ComponentPropsWithRef<T> = T extends React.ElementType ? React.ComponentPropsWithoutRef<T> & { ref?: React.Ref<any> } : never;
  type ComponentPropsWithoutRef<T> = T extends React.ElementType ? React.PropsWithoutRef<React.ComponentProps<T>> : never;
  type PropsWithoutRef<P> = P & { ref?: never };
  type ElementRef<C> = C extends React.ElementType ? React.ElementRef<C> : never;
  type ElementType<P = any> = keyof JSX.IntrinsicElements | React.ComponentType<P>;
  type Ref<T> = React.RefCallback<T> | React.RefObject<T> | null;
  type ForwardRefExoticComponent<P> = React.ExoticComponent<P> & { defaultProps?: Partial<P>; displayName?: string; };
  type RefAttributes<T> = { ref?: React.Ref<T> };
  
  // Fixes for ScannerInterface.tsx
  export interface AnalysisResultsProps {
    freshness: string;
    isCorrectProduce: boolean;
    details: {
      color: string;
      texture: string;
      spotting: string;
      firmness: string;
    };
    onReset: () => void;
    results: any;
  }

  // Fixing type for Button props and other components
  interface ButtonHTMLAttributes<T> extends HTMLAttributes<T> {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary';
    size?: 'default' | 'sm' | 'lg' | 'icon';
  }

  // Additional type definitions for button and other UI components
  type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary';
    size?: 'default' | 'sm' | 'lg' | 'icon';
    className?: string;
    children?: React.ReactNode;
    asChild?: boolean;
  };

  // Ensure proper type for various hooks and methods
  function useState<T>(initialState?: T): [T, React.Dispatch<React.SetStateAction<T>>];
  function useEffect(effect: React.EffectCallback, deps?: React.DependencyList): void;
  function useRef<T>(initialValue?: T): React.MutableRefObject<T>;
  function createContext<T>(defaultValue: T): React.Context<T>;
  function useContext<T>(context: React.Context<T>): T;
  function forwardRef<T, P = {}>(render: React.ForwardRefRenderFunction<T, P>): React.ForwardRefExoticComponent<React.PropsWithoutRef<P> & React.RefAttributes<T>>;
}

// Ensure React and its types are properly exported
declare module 'react' {
  export = React;
}

export {};
