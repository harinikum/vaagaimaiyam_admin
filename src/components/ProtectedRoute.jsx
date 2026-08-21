import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { authContext } from '../context/authContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useContext(authContext);
  // If not authenticated, redirect to sign-in page
  return isAuthenticated ? children : <Navigate to="/signin" replace />;
};

export default ProtectedRoute;
