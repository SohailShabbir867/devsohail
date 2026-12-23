import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { resolveRouteFromLocation } from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const initial = resolveRouteFromLocation(window.location.pathname, window.location.hash);

const app = (
  <React.StrictMode>
    <App initialRoute={initial.route} initialBlogSlug={initial.blogSlug ?? null} />
  </React.StrictMode>
);

if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
