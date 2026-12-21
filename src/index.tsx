import React from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import MainLayout from './layout/MainLayout/MainLayout';
import Resume from './components/Resume/Resume';
import Portfolio from './components/Portfolio/Portfolio';

/**
 * Application Router — รวม Route Path ทั้งหมดของแอปไว้ที่ไฟล์นี้
 */
const router = createBrowserRouter(
  [
    {
      path: '/',
      element: (
        <MainLayout>
          <Resume />
        </MainLayout>
      ),
    },
    {
      path: '/resume',
      element: (
        <MainLayout>
          <Resume />
        </MainLayout>
      ),
    },
    {
      path: '/portfolio',
      element: (
        <MainLayout>
          <Portfolio />
        </MainLayout>
      ),
    },
    {
      path: '*',
      element: <Navigate to="/" replace />,
    },
  ],
  {
    // รองรับทั้ง Cloudflare Pages (base '/') และ GitHub Pages project site (base '/nattakit-resume/')
    basename: import.meta.env.BASE_URL,
  },
);

export const AppRouter: React.FC = () => <RouterProvider router={router} />;

export default AppRouter;
