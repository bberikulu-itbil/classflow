import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initUiLang } from './i18n';
import './styles/tokens.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

initUiLang();

// PWA: the app can be installed on a computer or phone; it always loads the live site, so updates need no reinstall
if ('serviceWorker' in navigator && import.meta.env.PROD) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
