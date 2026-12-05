import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { MotionProvider, ToastProvider } from '../src';
import { ThemeProvider, applyPreference, applySavedAppearance, readPreference } from './theme';
import '../src/styles.css';
import './app.css';
import './gallery.css';

// Apply the saved theme before first paint to avoid a flash.
applyPreference(readPreference());
applySavedAppearance();

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionProvider>
      <ThemeProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ThemeProvider>
    </MotionProvider>
  </React.StrictMode>,
);
