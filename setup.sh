
#!/bin/bash
echo "Installing dependencies..."
npm install

echo "Installing additional dev dependencies..."
npm install -D @types/react @types/react-dom @types/node typescript @vitejs/plugin-react-swc vite

echo "Adding global React types..."
cat > src/global.d.ts << 'EOL'
import * as React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

// Fix for React types
declare module 'react' {
  interface ReactElement {
    type: any;
    props: any;
    key: any;
  }
}

// Fix specific to react-router-dom
declare module 'react-router-dom' {
  interface LinkProps {
    to: string;
    children?: React.ReactNode;
    className?: string;
    [key: string]: any;
  }
}
EOL

echo "Creating .npmrc file for dependencies..."
cat > .npmrc << 'EOL'
legacy-peer-deps=true
auto-install-peers=true
strict-peer-dependencies=false
shamefully-hoist=true
EOL

echo "Script completed successfully. You can now run the project with 'npm run dev'"
