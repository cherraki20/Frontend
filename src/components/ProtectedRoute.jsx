// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children, allowedUserTypes, redirectTo = "/login" }) {
  const token = localStorage.getItem("token");
  const { user } = useAuth();

  if (!token) return <Navigate to={redirectTo} replace />;

  const userType = user?.type || user?.role;
  if (allowedUserTypes && !allowedUserTypes.includes(userType)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
