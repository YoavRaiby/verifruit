
// Global TypeScript declarations
/// <reference types="react" />
/// <reference types="react-dom" />
/// <reference types="react-router-dom" />
/// <reference types="@tanstack/react-query" />

declare global {
  // Add any global type declarations here
  namespace React {
    // Proper definition for ReactNode that includes JSX.Element
    type ReactNode = 
      | JSX.Element
      | React.ReactElement
      | string
      | number
      | boolean
      | null
      | undefined
      | React.ReactNodeArray
      | React.ReactPortal
      | React.ReactFragment;
    
    type ReactNodeArray = Array<React.ReactNode>;
    
    interface ReactElement<P = any, T extends string | JSXElementConstructor<any> = string | JSXElementConstructor<any>> {
      type: T;
      props: P;
      key: Key | null;
    }
    
    type JSXElementConstructor<P> = (props: P) => ReactElement<any, any> | null;
    type Key = string | number;
    
    interface SyntheticEvent<T = Element> {
      target: EventTarget & T;
    }
    
    interface ChangeEvent<T = Element> extends SyntheticEvent<T> {
      target: EventTarget & T;
    }
    
    interface ComponentProps<T extends keyof JSX.IntrinsicElements | React.JSXElementConstructor<any>> {
      children?: React.ReactNode;
      key?: React.Key;
      [key: string]: any;
    }
    
    interface RefAttributes<T> extends Attributes {
      ref?: Ref<T>;
    }
    
    interface Attributes {
      key?: Key;
    }
    
    type Ref<T> = ((instance: T | null) => void) | RefObject<T> | null;
    
    interface RefObject<T> {
      readonly current: T | null;
    }

    interface ReactFragment {
      [key: string]: ReactNode;
    }
  }
  
  // Add any other global interfaces, types, or values here
  interface Window {
    scanAdded: CustomEvent;
  }

  // Add this for JSX namespace
  namespace JSX {
    interface Element extends React.ReactElement<any, any> { }
    interface IntrinsicElements {
      [elemName: string]: any;
    }
    interface ElementAttributesProperty {
      props: {};
    }
    interface ElementChildrenAttribute {
      children: {};
    }
  }
}

// Extend existing modules
declare module 'lucide-react' {
  // Add exported members that TypeScript doesn't recognize
  export const Eye: React.FC<IconProps>;
  export const Camera: React.FC<IconProps>;
  export const LogOut: React.FC<IconProps>;
  export const Menu: React.FC<IconProps>;
  export const User: React.FC<IconProps>;
  export const X: React.FC<IconProps>;
  export const Instagram: React.FC<IconProps>;
  export const Youtube: React.FC<IconProps>;
  export const BookOpen: React.FC<IconProps>;
  export const Refrigerator: React.FC<IconProps>;
  export const ShoppingBag: React.FC<IconProps>;
  export const BarChart3: React.FC<IconProps>;
  export const Check: React.FC<IconProps>;
  export const AlertCircle: React.FC<IconProps>;
  export const Info: React.FC<IconProps>;
  export const Leaf: React.FC<IconProps>;
  export const ShieldAlert: React.FC<IconProps>;
  export const Upload: React.FC<IconProps>;
  export const RefreshCw: React.FC<IconProps>;
  export const Thermometer: React.FC<IconProps>;
  export const Archive: React.FC<IconProps>;
  export const CameraOff: React.FC<IconProps>;
  export const Brain: React.FC<IconProps>;
  export const Image: React.FC<IconProps>;
  export const BarChart: React.FC<IconProps>;
  export const Beaker: React.FC<IconProps>;
  export const Dot: React.FC<IconProps>;
  export const GripVertical: React.FC<IconProps>;
  export const ArrowLeft: React.FC<IconProps>;
  export const ArrowRight: React.FC<IconProps>;
  export const ChevronDown: React.FC<IconProps>;
  export const ChevronRight: React.FC<IconProps>;
  export const ChevronLeft: React.FC<IconProps>;
  export const Circle: React.FC<IconProps>;
  export const Search: React.FC<IconProps>;
  export const MoreHorizontal: React.FC<IconProps>;
  export const Clock: React.FC<IconProps>;
  export const Trash2: React.FC<IconProps>;

  interface IconProps {
    color?: string;
    size?: number | string;
    strokeWidth?: number;
    className?: string;
    onClick?: () => void;
    [key: string]: any;
  }
}

declare module "recharts" {
  export interface LegendProps {
    [key: string]: any;
  }
  
  // Add other missing types from recharts
  export const LineChart: React.FC<any>;
  export const Line: React.FC<any>;
  export const XAxis: React.FC<any>;
  export const YAxis: React.FC<any>;
  export const CartesianGrid: React.FC<any>;
  export const Tooltip: React.FC<any>;
  export const Legend: React.FC<any>;
  export const ResponsiveContainer: React.FC<any>;
  export const PieChart: React.FC<any>;
  export const Pie: React.FC<any>;
  export const Cell: React.FC<any>;
  export const BarChart: React.FC<any>;
  export const Bar: React.FC<any>;
}

declare module "embla-carousel-react" {
  // Fix for UseEmblaCarouselType
  export type UseEmblaCarouselType = any;
  
  // Default export for useEmblaCarousel
  export default function useEmblaCarousel(
    options?: any,
    plugins?: any[]
  ): [
    (node: HTMLElement | null) => void,
    any | undefined
  ];
}

declare module "cmdk" {
  // Add missing CommandDialogProps type
  export interface CommandDialogProps {
    children?: React.ReactNode;
    [key: string]: any;
  }
  
  export const Command: React.FC<{
    children: React.ReactNode;
    [key: string]: any;
  }>;
  
  export namespace Command {
    export const Input: React.FC<any>;
    export const List: React.FC<any>;
    export const Empty: React.FC<any>;
    export const Group: React.FC<any>;
    export const Item: React.FC<any>;
    export const Separator: React.FC<any>;
    export const Dialog: React.FC<CommandDialogProps>;
  }
}

declare module 'react-router-dom' {
  export function BrowserRouter(props: { children: React.ReactNode }): JSX.Element;
  export function Routes(props: { children: React.ReactNode }): JSX.Element;
  export function Route(props: { path: string; element: React.ReactNode }): JSX.Element;
  export function Navigate(props: { to: string }): JSX.Element;
  export function Link(props: { 
    to: string; 
    children: React.ReactNode; 
    className?: string; 
    [key: string]: any;
  }): JSX.Element;
  export function useNavigate(): (path: string | number) => void;
  export function useLocation(): { pathname: string; search: string; hash: string; state: any };
  export function useParams<T = {}>(): T;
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

// Ensure this is treated as a module
export {};

