import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

  const storedToken = localStorage.getItem("token");

  if (!storedToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;