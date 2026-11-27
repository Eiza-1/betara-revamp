import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { applyMotionClass } from './lib/motion';
import './styles/fonts.css';
import './styles/site.css';

// set before the first paint, so the page never flashes motion it is about to switch off
applyMotionClass();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
