import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './App.tsx';
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import Blog from './pages/Blog.tsx';
import FAQ from './pages/FAQ.tsx';
import Download from './pages/Download.tsx';
import Contact from './pages/Contact.tsx';
import Panel from './pages/Panel.tsx';
import './index.css';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/blog', element: <Blog /> },
      { path: '/faq', element: <FAQ /> },
      { path: '/download', element: <Download /> },
      { path: '/contact', element: <Contact /> },
      { path: '/panel', element: <Panel /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  </StrictMode>
);
