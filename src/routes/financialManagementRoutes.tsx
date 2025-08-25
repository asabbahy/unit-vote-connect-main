
import React from 'react';
import { RouteObject } from 'react-router-dom';
import { SettingsLayout } from '../components/settings/SettingsLayout';
import ChartOfAccountsManager from '../components/financials/ChartOfAccountsManager';
import GeneralLedgerManager from '../components/financials/generalLedger/GeneralLedgerManager';
import ExpenseManager from '../components/financials/expenses/ExpenseManager';
import BudgetManager from '../components/financials/BudgetManager';
import ReserveManager from '../components/financials/reserves/ReserveManager';
import FinancialReports from '../components/financials/FinancialReports';
import { BudgetTab } from '../components/settings/BudgetTab';
import { CurrencySettings } from '../components/settings/CurrencySettings';
import { PaymentsTab } from '../components/settings/PaymentsTab';
import ProtectedRoute from '../components/ProtectedRoute';

export const financialManagementRoutes: RouteObject[] = [
  {
    path: '/financial-management/chart-of-accounts',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <ChartOfAccountsManager />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/ledger',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <GeneralLedgerManager />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/expenses',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <ExpenseManager />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/budget',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <BudgetManager />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/budget-planning',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <BudgetTab currentYear={new Date().getFullYear()} onSaveBudget={() => {}} />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/currency',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <CurrencySettings defaultCurrency="USD" onDefaultCurrencyChange={() => {}} />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/payments',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <PaymentsTab />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/reserves',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <ReserveManager />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/financial-management/reports',
    element: (
      <ProtectedRoute allowedRoles={['board']}>
        <SettingsLayout>
          <FinancialReports />
        </SettingsLayout>
      </ProtectedRoute>
    ),
  },
];
