
#!/bin/bash

# Install dependencies
npm install

# Create .npmrc if it doesn't exist
if [ ! -f .npmrc ]; then
  echo "# .npmrc file" > .npmrc
  echo "legacy-peer-deps=true" >> .npmrc
  echo "auto-install-peers=true" >> .npmrc
  echo "strict-peer-dependencies=false" >> .npmrc
  echo "shamefully-hoist=true" >> .npmrc
fi

# Create .env if it doesn't exist
if [ ! -f .env ]; then
  echo "# Environment variables" > .env
  echo "VITE_FIREBASE_API_KEY=your-api-key" >> .env
  echo "VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain" >> .env
  echo "VITE_FIREBASE_PROJECT_ID=your-project-id" >> .env
  echo "VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket" >> .env
  echo "VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id" >> .env
  echo "VITE_FIREBASE_APP_ID=your-app-id" >> .env
fi

echo "Setup complete. Run 'npm run dev' to start the development server."
