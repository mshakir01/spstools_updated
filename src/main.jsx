import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { readLocation } from './router.jsx';
import './styles/index.css';

const root = document.getElementById('root');
const initial = readLocation();
const app = <StrictMode><App initial={initial} /></StrictMode>;

// Every page is saved as HTML at build time, so React only has to attach to it.
if (root.dataset.path === initial.path) hydrateRoot(root, app);
else createRoot(root).render(app);
