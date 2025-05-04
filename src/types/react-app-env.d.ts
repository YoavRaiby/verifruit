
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

  // Add missing ReactNode type
  type ReactNode = 
    | ReactElement
    | ReactFragment
    | ReactPortal
    | string
    | number
    | boolean
    | null
    | undefined;
  
  interface ReactFragment {
    [key: string]: ReactNode;
  }
  
  interface ReactPortal extends ReactElement {
    key: Key | null;
    children: ReactNode;
  }
  
  // Add missing ChangeEvent type
  interface ChangeEvent<T = Element> extends SyntheticEvent<T> {
    target: EventTarget & T;
  }
  
  // Add missing SyntheticEvent type
  interface SyntheticEvent<T = Element> {
    bubbles: boolean;
    cancelable: boolean;
    currentTarget: EventTarget & T;
    defaultPrevented: boolean;
    eventPhase: number;
    isTrusted: boolean;
    nativeEvent: Event;
    preventDefault(): void;
    stopPropagation(): void;
    target: EventTarget & T;
    timeStamp: number;
    type: string;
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
  export function useNavigate(): (path: string | number) => void;
  export function useLocation(): { pathname: string; search: string; hash: string; state: any };
  export function useParams<T = {}>(): T;
}

// Lucide React declarations
declare module 'lucide-react' {
  interface IconProps {
    color?: string;
    size?: number | string;
    strokeWidth?: number;
    className?: string;
    onClick?: () => void;
    [key: string]: any;
  }
  
  // Add all needed icons
  export const ArrowLeft: React.FC<IconProps>;
  export const ArrowRight: React.FC<IconProps>;
  export const ChevronDown: React.FC<IconProps>;
  export const ChevronRight: React.FC<IconProps>;
  export const ChevronLeft: React.FC<IconProps>;
  export const Check: React.FC<IconProps>;
  export const X: React.FC<IconProps>;
  export const AlertCircle: React.FC<IconProps>;
  export const Info: React.FC<IconProps>;
  export const Menu: React.FC<IconProps>;
  export const User: React.FC<IconProps>;
  export const LogOut: React.FC<IconProps>;
  export const Instagram: React.FC<IconProps>;
  export const Youtube: React.FC<IconProps>;
  export const Camera: React.FC<IconProps>;
  export const BookOpen: React.FC<IconProps>;
  export const Refrigerator: React.FC<IconProps>;
  export const ShoppingBag: React.FC<IconProps>;
  export const BarChart3: React.FC<IconProps>;
  export const Upload: React.FC<IconProps>;
  export const RefreshCw: React.FC<IconProps>;
  export const Thermometer: React.FC<IconProps>;
  export const Archive: React.FC<IconProps>;
  export const CameraOff: React.FC<IconProps>;
  export const Brain: React.FC<IconProps>;
  export const Image: React.FC<IconProps>;
  export const BarChart: React.FC<IconProps>;
  export const Beaker: React.FC<IconProps>;
  export const Search: React.FC<IconProps>;
  export const Circle: React.FC<IconProps>;
  export const Leaf: React.FC<IconProps>;
  export const ShieldAlert: React.FC<IconProps>;
  export const Clock: React.FC<IconProps>;
  export const Trash2: React.FC<IconProps>;
  export const MoreHorizontal: React.FC<IconProps>;
  export const Dot: React.FC<IconProps>;
  export const GripVertical: React.FC<IconProps>;
  export const Eye: React.FC<IconProps>;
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

declare module 'cmdk' {
  export interface CommandProps {
    children: React.ReactNode;
    [key: string]: any;
  }
  export const Command: React.FC<CommandProps>;
  export namespace Command {
    export const Input: React.FC<any>;
    export const List: React.FC<any>;
    export const Empty: React.FC<any>;
    export const Group: React.FC<any>;
    export const Item: React.FC<any>;
    export const Separator: React.FC<any>;
    export const Dialog: React.FC<any>;
  }
  
  export interface CommandDialogProps {
    children?: React.ReactNode;
    [key: string]: any;
  }
}

declare module 'react-day-picker' {
  export interface DayPickerProps {
    [key: string]: any;
  }
  export const DayPicker: React.FC<DayPickerProps>;
}

declare module 'embla-carousel-react' {
  export default function useEmblaCarousel(
    options?: any,
    plugins?: any[]
  ): [
    (node: HTMLElement | null) => void,
    any | undefined
  ];
}

declare module 'recharts' {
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
  
  export interface LegendProps {
    [key: string]: any;
  }
}

declare module 'vaul' {
  export const Drawer: any;
  export namespace Drawer {
    export const Root: React.FC<any>;
    export const Trigger: React.FC<any>;
    export const Portal: React.FC<any>;
    export const Overlay: React.FC<any>;
    export const Content: React.FC<any>;
    export const Title: React.FC<any>;
    export const Description: React.FC<any>;
    export const Close: React.FC<any>;
  }
  export type DrawerContentProps = any;
}
