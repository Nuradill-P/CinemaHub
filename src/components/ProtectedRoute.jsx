import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const { pathname, search, hash } = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/register" replace state={{ from: { pathname, search, hash } }} />;
  }
  return <Outlet />;
}
