import { createBrowserRouter } from "react-router";
// layouts
import MainLayout from "../layouts/MainLayout/MainLayout";
// pages
import Home from "../pages/Home/Home";
import Admin from "../pages/Admin/Admin";
import Cart from "../pages/Cart/Cart";
import Products from "../pages/Products/Products";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";
import ProductDetails from "../pages/ProductDetails/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        Component: MainLayout,
        children: [
          {
            index: true,
            // element: <Home />,
            Component: Home,
          },
          {
            path: "admin",
            Component: Admin,
          },
          {
            path: "cart",
            Component: Cart,
          },
          {
            path: "products",
            Component: Products,
            // children: [{ path: ":id", Component: ProductDetails }],
          },
          { path: "products/:id", Component: ProductDetails },
        ],
      },
      {
        Component: AuthLayout,
        children: [
          { path: "login", Component: Login },
          { path: "register", Component: Register },
        ],
      },
      { path: "*", Component: NotFound },
    ],
  },
]);

export default router;
