import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const isAuthenticated = true; // Toggle or connect to your auth state
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}