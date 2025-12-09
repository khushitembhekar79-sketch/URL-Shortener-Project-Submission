// C:\Users\hp\OneDrive\Desktop\URL Shortner project\URL shortner frontend\src\index.jsx

import React from 'react';
// Import the necessary React DOM rendering library
import ReactDOM from 'react-dom/client'; 
// Import the component you just shared
import URLShortener from './URLShortener.jsx'; // Assuming the component above is saved as URLShortener.jsx
import './style.css'; // Make sure this file exists

// Find the root container in your HTML file
const container = document.getElementById('root'); 

// Create a React root and render the component inside it
const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <URLShortener />
  </React.StrictMode>
);
