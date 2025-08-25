
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SettingsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Only board members can access this page
  useEffect(() => {
    if (user?.role !== 'board') {
      navigate('/');
    }
  }, [user, navigate]);

  // Redirect to community settings page (handled by the route in App.tsx)
  return null;
};

export default SettingsPage;
