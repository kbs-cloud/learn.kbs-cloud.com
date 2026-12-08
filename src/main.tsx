import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const registerOffline = () => {
    void navigator.serviceWorker.register('/sw.js').catch(() => {});
  };
  window.addEventListener('load', registerOffline, { once: true });
  window.addEventListener('online', () => {
    if (!navigator.serviceWorker.controller) registerOffline();
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
