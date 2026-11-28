import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import './index.css';
import { services } from './data/site';
import RootLayout from './layouts/RootLayout';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import ServicePage from './pages/services/ServicePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'careers', element: <Careers /> },
      { path: 'contact', element: <Contact /> },
      // One route per service, generated from src/data/site.js
      ...services.map((s) => ({
        path: s.slug,
        element: <ServicePage slug={s.slug} />,
      })),
    ],
  },
], {
  // Match Vite's `base` so routes work under a sub-path (e.g. GitHub Pages)
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
