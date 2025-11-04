import { Navigate } from 'react-router';
import { jwtDecode } from "jwt-decode";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if(!token) {
    return <Navigate to="/" replace />;
  }

  const { role } = jwtDecode<{ role: string }>(token);

  if (role === 'admin') {
    return children;
  }

  return <Navigate to="/" replace />;
};

export default ProtectedRoute;
