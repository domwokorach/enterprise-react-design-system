import React from 'react';
import {createRoot} from 'react-dom/client';
import {Gallery} from './Gallery';
import '../src/styles.css';
import './gallery.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><Gallery/></React.StrictMode>);
