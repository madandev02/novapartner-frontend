import { createBrowserRouter } from "react-router-dom";

// Public pages
import Home from "../pages/public/Home";
import Login from "../pages/auth/Login";

// Protected
import { ProtectedRoute } from "./ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardHome from "../pages/dashboard/DashboardHome";

// Modules
import ProvidersPage from "../pages/providers/ProvidersPage";
import CategoriesPage from "../pages/categories/CategoriesPage";
import ContractsPage from "../pages/contracts/ContractsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "providers", element: <ProvidersPage /> },
      { path: "categories", element: <CategoriesPage /> },
      { path: "contracts", element: <ContractsPage /> },
    ],
  },
]);
