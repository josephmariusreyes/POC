import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppMainLayout } from '../shared/layout/AppMainLayout';
import { PublicLayout } from '../shared/layout/PublicLayout';
import { LoginPage } from '../../features/user/pages/LoginPage';
import { RegisterPage } from '../../features/user/pages/RegisterPage';
import { TodoDetailsPage } from '../../features/todos/pages/TodoDetailsPage';
import { TodoListPage } from '../../features/todos/pages/TodoListPage';

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/user/login', element: <LoginPage /> },
      { path: '/user/register', element: <RegisterPage /> },
    ],
  },
  {
    element: <AppMainLayout />,
    children: [
      { path: '/todo/list', element: <TodoListPage /> },
      { path: '/todo/details', element: <TodoDetailsPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/user/login" replace /> },
]);
