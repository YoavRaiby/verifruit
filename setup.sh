
#!/bin/bash
echo "Installing dependencies..."
npm install

echo "Installing additional dev dependencies..."
npm install -D @types/react @types/react-dom @types/node typescript @vitejs/plugin-react-swc vite

# Create .npmrc file to prevent package lock
echo "Creating .npmrc file..."
cat > .npmrc << EOF
legacy-peer-deps=true
EOF

# Create .env file
echo "Creating .env file..."
cat > .env << EOF
VITE_APP_NAME=VeriFruit
VITE_APP_VERSION=1.0.0
EOF

echo "Setup completed successfully. You can now run the project with 'npm run dev'"
