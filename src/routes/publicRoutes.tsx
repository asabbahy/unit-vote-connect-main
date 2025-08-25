
import React from 'react';
import { RouteObject } from 'react-router-dom';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';

export const publicRoutes: RouteObject[] = [
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '*',
    element: <NotFound />,
  }
];
