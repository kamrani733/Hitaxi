import React from 'react';
import { useAuth } from '@/app/hooks/AuthProvider';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated() ? children : <div>You are not authorized to access this page.</div>;
};

export default ProtectedRoute;
