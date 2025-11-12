import { createBrowserRouter } from 'react-router-dom';
import { ROUTES as AppRoutes } from './routes';
import Layout from './Layout/Layout';
import { GamePage, HomePage, SignInPage, SignUpPage } from '@/pages';
import { ProtectedRoute } from '@/shared/ui/ProtectedRoute';
import { PublicRoute } from '@/shared/ui/PublicRoute';

export const router = createBrowserRouter([
  {
    path: AppRoutes.HOME,
    element: <Layout />,
    children: [
      {
        path: AppRoutes.HOME,
        element: <HomePage />,
      },
      {
        path: AppRoutes.SIGNIN,
        element: (
          <PublicRoute>
            <SignInPage />
          </PublicRoute>
        ),
      },
      {
        path: AppRoutes.SIGNUP,
        element: <SignUpPage />,
      },
      {
        path: AppRoutes.GAME,
        element: (
          <ProtectedRoute>
            <GamePage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
