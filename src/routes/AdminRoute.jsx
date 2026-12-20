import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LuxuryLoader } from '../components/common/LuxuryLoader';
import toast from 'react-hot-toast';

export const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LuxuryLoader mode="fullScreen" message="Verifying security clearance..." />;
  }

  if (!user || !isAdmin) {
    if (user && !isAdmin) {
      toast.error('Access restricted to authorized administrators. Please sign in with an admin account.');
    } else {
      toast.error('Administrative clearance required.');
    }
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
};

