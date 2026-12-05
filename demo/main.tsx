import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ThemeProvider, applyPreference, readPreference } from './theme';
import '../src/styles.css';
import './app.css';
import './gallery.css';

// Apply the saved theme before first paint to avoid a flash.
applyPreference(readPreference());

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
