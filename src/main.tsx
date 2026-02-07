import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { checkDeprecations } from './utils/deprecation';

// Emit one-time deprecation warnings so developers are aware of
// removed / renamed features before the next major release.
checkDeprecations();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
