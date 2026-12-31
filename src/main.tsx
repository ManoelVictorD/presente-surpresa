import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// Fontes auto-hospedadas via @font-face em index.css, só o
// subconjunto latino (orçamento de performance).
import App from './App';

// Frame-buster: script classico no <head> (public/frame-buster.js),
// antes deste modulo: ver index.html.

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root não encontrado.');
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// PWA (ESP-07): SW versionado, sem telemetria; API nunca cacheada.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => { /* ESP-17: sem service worker o treino abre pela rede do mesmo jeito; offline e bonus */ });
  });
}
