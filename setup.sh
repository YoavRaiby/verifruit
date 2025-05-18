
#!/bin/bash
echo "Installing dependencies..."
npm install

echo "Installing additional dev dependencies..."
npm install -D @types/react @types/react-dom @types/node typescript @vitejs/plugin-react-swc vite

echo "Creating .npmrc file for dependencies..."
cat > .npmrc << 'EOL'
legacy-peer-deps=true
auto-install-peers=true
strict-peer-dependencies=false
shamefully-hoist=true
EOL

echo "Creating basic .env file..."
cat > .env << 'EOL'
VITE_APP_TITLE=VeriFruit
EOL

echo "Script completed successfully. You can now run the project with 'npm run dev'"
