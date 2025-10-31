import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
// layouts
import MainLayout from "@/layouts/MainLayout/MainLayout";
import AuthLayout from "@/layouts/AuthLayout/AuthLayout";
// pages
import Home from "@/pages/Home/Home";
import Admin from "@/pages/Admin/Admin";
import Cart from "@/pages/Cart/Cart";
// import Products from "@/pages/Products/Products";
import Login from "@/pages/Login/Login";
import Register from "@/pages/Register/Register";
import NotFound from "@/pages/NotFound/NotFound";
import ProductDetails from "@/pages/ProductDetails/ProductDetails";
// middleware
import authMiddleware from "./middleware/authMiddleware";

const Products = lazy(() => import("@/pages/Products/Products"));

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
            middleware: [authMiddleware],
            loader: async () => {
              console.log("Admin Loader !!!");
            },
          },
          {
            path: "cart",
            Component: Cart,
          },
          {
            path: "products",
            Component: () => (
              <Suspense
                fallback={<div>🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃🔃</div>}
              >
                <Products />
              </Suspense>
            ),
            // children: [{ path: ":id", Component: ProductDetails }],
          },
          {
            path: "products/:id",
            Component: ProductDetails,
            loader: async () => {
              // for (let i = 0; i < 100000; i++) {
              //   console.log(i);
              // }
              console.log("Route Loader !!!");
              return { message: "Data from loader" };
            },
          },
        ],
      },
      {
        Component: AuthLayout,
        children: [
          { path: "login", Component: Login },
          {
            path: "register",
            Component: Register,
            action: async ({ request }) => {
              const formData = await request.formData();
              const data = Object.fromEntries(formData.entries());
              console.log("🚀 ~ data:", data);
              return data;
            },
          },
        ],
      },
      { path: "*", Component: NotFound },
    ],
  },
]);

export default router;
