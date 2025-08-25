
import React from 'react';
import { RouteObject } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Financials from '../pages/Financials';
import Voting from '../pages/Voting';
import Calendar from '../pages/Calendar';
import Notifications from '../pages/Notifications';
import ProtectedRoute from '../components/ProtectedRoute';

export const protectedRoutes: RouteObject[] = [
  {
    path: '/',
    element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
  },
  {
    path: '/financials',
    element: <ProtectedRoute><Financials /></ProtectedRoute>,
  },
  {
    path: '/voting',
    element: <ProtectedRoute><Voting /></ProtectedRoute>,
  },
  {
    path: '/calendar',
    element: <ProtectedRoute><Calendar /></ProtectedRoute>,
  },
  {
    path: '/notifications',
    element: <ProtectedRoute><Notifications /></ProtectedRoute>,
  },
];
