
import React from 'react';
import { RouteObject } from 'react-router-dom';
import Community from '../pages/Community';
import Vendors from '../pages/Vendors';
import SettingsPage from '../pages/Settings';
import ProtectedRoute from '../components/ProtectedRoute';

export const boardMemberRoutes: RouteObject[] = [
  {
    path: '/community',
    element: <ProtectedRoute allowedRoles={['board']}><Community /></ProtectedRoute>,
  },
  {
    path: '/vendors',
    element: <ProtectedRoute allowedRoles={['board']}><Vendors /></ProtectedRoute>,
  },
  {
    path: '/vendors/:id',
    element: <ProtectedRoute allowedRoles={['board']}><Vendors /></ProtectedRoute>,
  },
  {
    path: '/settings',
    element: <ProtectedRoute allowedRoles={['board']}><SettingsPage /></ProtectedRoute>,
  },
];
