
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Import Firebase explicitly before the app to ensure initialization
import './lib/firebase';

// Add error boundary for better error handling
const root = createRoot(document.getElementById("root")!);

// Global error handler
window.addEventListener('error', (event) => {
  console.error('Global error caught:', event.error);
});

// Render with strict mode for better development experience
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
