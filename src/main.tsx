import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.tsx';
import { Services } from './components/Services.tsx';
import { ServicesHK } from './components/ServicesHK.tsx';
import { DiscoveryForm } from './components/DiscoveryForm.tsx';
import { NotFound } from './components/NotFound.tsx';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/services" element={<ServicesHK />} />
          <Route path="/services-ph" element={<Services />} />
          <Route path="/start" element={<DiscoveryForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>
);