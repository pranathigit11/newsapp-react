import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * Entry point — Renders the App into the DOM
 * StrictMode is enabled for development best practices
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
