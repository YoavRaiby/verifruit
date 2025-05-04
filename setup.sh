
#!/bin/bash
echo "Installing dependencies..."
npm install

echo "Installing additional dev dependencies..."
npm install -D @types/react @types/react-dom @types/node typescript @vitejs/plugin-react-swc vite

# Make sure vite is accessible from the command line
export PATH="$PATH:./node_modules/.bin"

echo "Script completed successfully. You can now run the project with 'npm run dev'"

