import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-50">
        <p className="font-serif text-lg text-luxury-700 animate-pulse">Verifying administrative security clearance...</p>
      </div>
    );
  }

  if (!user) {
    toast.error('Administrative sign-in required.');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    toast.error('Access restricted to authorized administrators.');
    return <Navigate to="/" replace />;
  }

  return children;
};
