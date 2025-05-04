
#!/bin/bash
echo "Installing dependencies..."
npm install

echo "Installing additional dev dependencies..."
npm install -D @types/react @types/react-dom @types/node @types/react-router-dom vite @vitejs/plugin-react-swc 

echo "Setup complete! You can now run the project with 'npm run dev'"
