
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Index = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // If user is authenticated, redirect to dashboard
    // If not authenticated, redirect to login
    if (!isLoading) {
      if (user) {
        navigate('/');
      } else {
        navigate('/login');
      }
    }
  }, [user, isLoading, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-offwhite">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-terracotta">HOA Manager</h1>
        <p className="text-xl text-muted-foreground mt-2">Loading...</p>
      </div>
    </div>
  );
};

export default Index;
