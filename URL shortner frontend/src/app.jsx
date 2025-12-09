import React from 'react';
import URLShortener from './URLShortener.jsx'; // Assuming the main logic is in URLShortener.jsx
import './App.css'; // Optional: Use a specific App.css for global body/layout styles

function App() {
  return (
    <div className="App">
      {/* The URLShortener component contains all the logic:
        1. Input a long URL (state)
        2. Output a short code (API call and state display)
        
        The redirection (2) and backend learning concepts (3) 
        are handled by the server, not the React component itself.
      */}
      <URLShortener />
    </div>
  );
}

export default App;