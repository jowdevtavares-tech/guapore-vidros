import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/projects.css';
import './styles/process.css';
import './styles/faq.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
