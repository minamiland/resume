if (import.meta.env.DEV) {
  void import('react-grab');
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './vendor/doc-page.js';
import App from './App.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('#root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
