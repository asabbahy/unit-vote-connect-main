
import React from 'react';
import { RouteObject } from 'react-router-dom';
import { SettingsLayout } from '../components/settings/SettingsLayout';
import { CommunityProfileTab } from '../components/settings/CommunityProfileTab';
import { DocumentsTab } from '../components/settings/DocumentsTab';
import { ChargesTab } from '../components/settings/ChargesTab';
import { RulesTab } from '../components/settings/RulesTab';
import { NotificationsTab } from '../components/settings/NotificationsTab';
import { SecurityTab } from '../components/settings/SecurityTab';
import ProtectedRoute from '../components/ProtectedRoute';

export const settingsRoutes: RouteObject[] = [
  {
    path: '/settings/community',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <CommunityProfileTab />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/settings/documents',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <DocumentsTab />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/settings/charges',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <ChargesTab units={[]} />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/settings/rules',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <RulesTab />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/settings/notifications',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <NotificationsTab />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/settings/security',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <SecurityTab />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
];
