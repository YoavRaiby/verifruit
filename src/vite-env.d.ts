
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

  export function useState<T>(initialState: T | (() => T)): [T, React.Dispatch<React.SetStateAction<T>>];
  export function useState<T = undefined>(): [T | undefined, React.Dispatch<React.SetStateAction<T | undefined>>];
  export function useEffect(effect: React.EffectCallback, deps?: React.DependencyList): void;
  export function useRef<T>(initialValue: T): React.MutableRefObject<T>;
  export function useRef<T>(initialValue: T | null): React.RefObject<T>;
  export function useRef<T = undefined>(): React.MutableRefObject<T | undefined>;
  export function forwardRef<T, P = {}>(render: React.ForwardRefRenderFunction<T, P>): React.ForwardRefExoticComponent<React.PropsWithoutRef<P> & React.RefAttributes<T>>;
}

// Ensure Lucide icons are properly declared
declare module 'lucide-react' {
  import React from 'react';
  export const Camera: React.FC<React.SVGProps<SVGSVGElement>>;
  export const UploadIcon: React.FC<React.SVGProps<SVGSVGElement>>;
  export const RefreshCw: React.FC<React.SVGProps<SVGSVGElement>>;
  export const ChevronRight: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Check: React.FC<React.SVGProps<SVGSVGElement>>;
  export const X: React.FC<React.SVGProps<SVGSVGElement>>;
  export const AlertTriangle: React.FC<React.SVGProps<SVGSVGElement>>;
  export const ShieldCheck: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Info: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Clock: React.FC<React.SVGProps<SVGSVGElement>>;
  export const BarChart: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Shuffle: React.FC<React.SVGProps<SVGSVGElement>>;
  export const AlertCircle: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Trash2: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Leaf: React.FC<React.SVGProps<SVGSVGElement>>;
  export const ShieldAlert: React.FC<React.SVGProps<SVGSVGElement>>;
  export const LogOut: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Menu: React.FC<React.SVGProps<SVGSVGElement>>;
  export const User: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Instagram: React.FC<React.SVGProps<SVGSVGElement>>;
  export const ArrowLeft: React.FC<React.SVGProps<SVGSVGElement>>;
  export const BookOpen: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Refrigerator: React.FC<React.SVGProps<SVGSVGElement>>;
  export const ShoppingBag: React.FC<React.SVGProps<SVGSVGElement>>;
  export const BarChart3: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Eye: React.FC<React.SVGProps<SVGSVGElement>>;
  export const ChevronDown: React.FC<React.SVGProps<SVGSVGElement>>;
  export const Lightbulb: React.FC<React.SVGProps<SVGSVGElement>>;
  export const LayoutGrid: React.FC<React.SVGProps<SVGSVGElement>>;
}
