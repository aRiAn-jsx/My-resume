import React from 'react';
import { createRoot } from 'react-dom/client';
import './hero.css';
import { CyberExperience } from './components/CyberExperience';

const mountNode = document.getElementById('cyber-hero-root');

if (mountNode) {
  createRoot(mountNode).render(
    <React.StrictMode>
      <CyberExperience />
    </React.StrictMode>
  );
}
