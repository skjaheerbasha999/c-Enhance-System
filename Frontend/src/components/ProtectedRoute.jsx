import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // Show a premium aqua loading spinner while checking local sessions
  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-cyan-500 animate-spin" />
        <span className="text-xs text-cyan-400 font-mono tracking-widest uppercase">
          Verifying Session...
        </span>
      </div>
    );
  }

  // Not authenticated? Send to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
