import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';
import { initGlobalTracking } from './lib/analytics.ts';

// Initialize global Meta & GTM conversion tracking listeners
initGlobalTracking();

const HelmetProviderCast = HelmetProvider as any;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProviderCast>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProviderCast>
  </StrictMode>,
);

// Dismiss the pre-rendering loader overlay once React has mounted
const dismissLoader = () => {
  const loader = document.getElementById('initial-loader');
  if (loader) {
    loader.style.transition = 'opacity 0.4s ease';
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 400);
  }
};

// Use requestAnimationFrame to wait for the first paint, then dismiss
requestAnimationFrame(() => {
  requestAnimationFrame(dismissLoader);
});

// Service Worker Management: register in production, unregister/clear in development
if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((reg) => console.log('[SW] Registered:', reg.scope))
        .catch((err) => console.warn('[SW] Registration failed:', err));
    });
  } else {
    // In development, unregister any active service worker to prevent stale caching issues
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const registration of registrations) {
        registration.unregister().then((success) => {
          if (success) {
            console.log('[SW] Successfully unregistered stale service worker in development');
            window.location.reload();
          }
        });
      }
    });

    // Clear dev caches
    if (window.caches) {
      caches.keys().then((keys) => {
        keys.forEach((key) => {
          caches.delete(key);
        });
      });
    }
  }
}
