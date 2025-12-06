import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  if (loading) return <p className="p-8 text-center">Cargando...</p>;

  if (!user) return <Navigate to="/login" replace />;

  return children;
};
