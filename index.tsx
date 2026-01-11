
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Folosim un ID specific pentru a evita conflicte în WordPress
const rootElement = document.getElementById('nicho-wizard-root');

if (!rootElement) {
  console.error("NICHO WIZARD: Could not find container #nicho-wizard-root");
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
