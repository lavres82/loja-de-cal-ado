import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";
import { CategoriesPage } from "./pages/CategoriesPage";
import { MyOrdersPage } from "./pages/MyOrdersPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { SignUpPage } from "./pages/SignUpPage";
import { LoginPage } from "./pages/LoginPage";
import { CartPage } from "./pages/CartPage";
import { RootLayout } from "./layouts/RootLayout";
import { ErrorPage } from "./components/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "produtos",
        Component: ProductsPage,
      },
      {
        path: "produtos/:categoria",
        Component: ProductsPage,
      },
      {
        path: "produto/:id",
        Component: ProductDetailPage,
      },
      {
        path: "categorias",
        Component: CategoriesPage,
      },
      {
        path: "carrinho",
        Component: CartPage,
      },
      {
        path: "meus-pedidos",
        Component: MyOrdersPage,
      },
      {
        path: "cadastre-se",
        Component: SignUpPage,
      },
      {
        path: "login",
        Component: LoginPage,
      },
      {
        path: "*",
        Component: ErrorPage,
      },
    ],
  },
]);