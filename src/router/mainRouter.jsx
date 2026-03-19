import { lazy } from "react";

const Home = lazy(() => import("../pages/Home.jsx"));
const Dashboard = lazy(() => import("../pages/Dashboard.jsx"));
const MainLayout = lazy(() => import("../layout/MainLayout.jsx"));
const Content = lazy(() => import("../pages/Content.jsx"));
const Products = lazy(() => import("../pages/Products.jsx"));

const mainRouter = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      path: "/home",
      element: <Home />,
    },
    {
      path: "/dashboard",
      element: <Dashboard />,
    },
    {
      path: "/content",
      element: <Content />,
    },
    {
      path: "/products",
      element: <Products />,
    },
  ],
};

export default mainRouter;
