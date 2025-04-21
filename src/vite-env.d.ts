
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

// Make sure React types are properly defined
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
}

// Ensure proper React types are available
declare module 'react' {
  export import createElement = React.createElement;
  export import Children = React.Children;
  export import Component = React.Component;
  export import PureComponent = React.PureComponent;
  export import Fragment = React.Fragment;
  export import Ref = React.Ref;
  export import RefObject = React.RefObject;
  export import RefCallback = React.RefCallback;
  export import ReactNode = React.ReactNode;
  export import ReactElement = React.ReactElement;
  export import ReactInstance = React.ReactInstance;
  export import ComponentClass = React.ComponentClass;
  export import ComponentType = React.ComponentType;
  export import ComponentProps = React.ComponentProps;
  export import ComponentPropsWithRef = React.ComponentPropsWithRef;
  export import ComponentPropsWithoutRef = React.ComponentPropsWithoutRef;
  export import ElementType = React.ElementType;
  export import ElementRef = React.ElementRef;
  export import Context = React.Context;
  export import Consumer = React.Consumer;
  export import Provider = React.Provider;
  export import ForwardRefExoticComponent = React.ForwardRefExoticComponent;
  export import PropsWithoutRef = React.PropsWithoutRef;
  export import PropsWithRef = React.PropsWithRef;
  export import MemoExoticComponent = React.MemoExoticComponent;
  export import LazyExoticComponent = React.LazyExoticComponent;
  export import NamedExoticComponent = React.NamedExoticComponent;
  export import FC = React.FC;
  export import FunctionComponent = React.FunctionComponent;
  export import VFC = React.VFC;
  export import VoidFunctionComponent = React.VoidFunctionComponent;
  export import HTMLProps = React.HTMLProps;
  export import HTMLAttributes = React.HTMLAttributes;
  export import ClassAttributes = React.ClassAttributes;
  export import FormEvent = React.FormEvent;
  export import ChangeEvent = React.ChangeEvent;
  export import SyntheticEvent = React.SyntheticEvent;
  export import ButtonHTMLAttributes = React.HTMLAttributes<HTMLButtonElement>;
  export import KeyboardEvent = React.KeyboardEvent;

  export function useState<T>(initialState: T | (() => T)): [T, React.Dispatch<React.SetStateAction<T>>];
  export function useState<T = undefined>(): [T | undefined, React.Dispatch<React.SetStateAction<T | undefined>>];
  export function useEffect(effect: React.EffectCallback, deps?: React.DependencyList): void;
  export function useRef<T>(initialValue: T): React.MutableRefObject<T>;
  export function useRef<T>(initialValue: T | null): React.RefObject<T>;
  export function useRef<T = undefined>(): React.MutableRefObject<T | undefined>;
  export function forwardRef<T, P = {}>(render: React.ForwardRefRenderFunction<T, P>): React.ForwardRefExoticComponent<React.PropsWithoutRef<P> & React.RefAttributes<T>>;
  export function createContext<T>(defaultValue: T): React.Context<T>;
  export function useContext<T>(context: React.Context<T>): T;
  export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: React.DependencyList): T;
}
