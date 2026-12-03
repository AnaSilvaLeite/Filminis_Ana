import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function RotaProtegida({ token, role, somenteAdmin = false }) {
  const location = useLocation();
  if (!token) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (somenteAdmin && role !== "admin") return <Navigate to="/home" replace />;
  return <Outlet />;
}
