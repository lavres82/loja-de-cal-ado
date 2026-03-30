import { createBrowserRouter } from 'react-router';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { OrdersPage } from './pages/OrdersPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { RootLayout } from './layouts/RootLayout';
import { ErrorPage } from './components/ErrorPage';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: 'produtos',
        element: <ProductsPage />
      },
      {
        path: 'produtos/:id',
        element: <ProductDetailPage />
      },
      {
        path: 'categorias',
        element: <CategoriesPage />
      },
      {
        path: 'meus-pedidos',
        element: <OrdersPage />
      },
      {
        path: 'carrinho',
        element: <CartPage />
      },
      {
        path: 'login',
        element: <LoginPage />
      },
      {
        path: 'cadastre-se',
        element: <SignUpPage />
      },
      {
        path: '*',
        element: <ErrorPage />
      }
    ]
  }
], {
  basename: import.meta.env.BASE_URL,
});
