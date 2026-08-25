import React from 'react';
import { createRoot } from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import App from './App';
import './styles.css';

const nativePreview = import.meta.env.DEV && new URLSearchParams(window.location.search).get('nativePreview') === 'ios';

if (Capacitor.isNativePlatform() || nativePreview) {
  document.documentElement.classList.add('native-platform');
  document.documentElement.classList.add(`native-${nativePreview ? 'ios' : Capacitor.getPlatform()}`);
  if (nativePreview) {
    document.documentElement.style.setProperty('--safe-area-inset-left', '59px');
    document.documentElement.style.setProperty('--safe-area-inset-right', '59px');
  }
  const viewport = document.querySelector('meta[name="viewport"]');
  viewport?.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
