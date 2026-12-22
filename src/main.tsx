import React from 'react';
import ReactDOM from 'react-dom/client';

// Self-hosted fonts — strict latin + arabic subsets and exact weights used only
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/allura/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/amiri/arabic-400.css';

import './styles/tokens.css';
import './styles/global.css';
import './styles/envelope.css';

import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
