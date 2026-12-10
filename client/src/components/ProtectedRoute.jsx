
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {

  const { organization, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!organization) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
