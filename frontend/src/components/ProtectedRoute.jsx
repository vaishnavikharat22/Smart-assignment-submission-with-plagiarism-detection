import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // If user exists but role doesn't match, redirect to their home or show access denied
    // For simplicity, just redirecting to home/dashboard if role mismatch
    return <Navigate to="/" />; 
  }

  return children;
};

export default ProtectedRoute;
