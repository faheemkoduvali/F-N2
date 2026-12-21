import React from 'react';
import ReactDOM from 'react-dom/client';

// Self-hosted modern editorial fonts — zero CDN failure risk
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/allura/400.css';
import '@fontsource/plus-jakarta-sans/300.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/amiri/400.css';
import '@fontsource/amiri/700.css';

import './styles/tokens.css';
import './styles/global.css';
import './styles/envelope.css';

import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
