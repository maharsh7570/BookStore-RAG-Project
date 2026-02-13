import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // While checking auth (page refresh)
  if (loading) {
    return <p className="p-6">Checking authentication...</p>;
  }

  // If not logged in → redirect
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If logged in → show page
  return children;
}

export default ProtectedRoute;
