
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './lib/firebase'; // Import firebase to ensure initialization

// Wrap in a try-catch to help debug any initialization issues
try {
  createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("Application rendered successfully");
} catch (error) {
  console.error("Failed to render application:", error);
}
