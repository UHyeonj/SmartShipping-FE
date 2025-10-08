import { createBrowserRouter } from 'react-router';
import { Outlet, Navigate } from 'react-router';
import MainLayout from '../layouts/MainLayOut';
import Login from '../pages/Login';
import Schedule from '../pages/Schedule';

const routes = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: (
      <MainLayout>
        <Outlet />
      </MainLayout>
    ),
    children: [
      {
        index: true, // 기본 경로 '/'에서 schedule으로 자동 리다이렉트
        element: <Navigate to="/schedule" replace />,
      },
      {
        path: 'schedule',
        element: <Schedule />,
      },
    ],
  },
]);

export default routes;
