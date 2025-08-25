
import { useState } from 'react';
import { ChartOfAccount } from '../../../../models/financial';
import { ExpenseWithStatus } from '../types/ExpenseTypes';
import { format } from 'date-fns';

export const useMockData = () => {
  // Mock chart of accounts data
  const [accounts] = useState<ChartOfAccount[]>([
    {
      account_code: '5000',
      account_name: 'Building Maintenance',
      category: 'expense',
      parent_code: null,
      is_reserve: false,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      account_code: '5100',
      account_name: 'Utilities',
      category: 'expense',
      parent_code: null,
      is_reserve: false,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      account_code: '5200',
      account_name: 'Security',
      category: 'expense',
      parent_code: null,
      is_reserve: false,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ]);
  
  // Mock units data
  const [units] = useState([
    { id: 'unit1', number: '101' },
    { id: 'unit2', number: '102' },
    { id: 'unit3', number: '103' },
  ]);
  
  // Mock vendors data
  const [vendors] = useState([
    { id: 'vendor1', name: 'ABC Plumbing' },
    { id: 'vendor2', name: 'XYZ Electric' },
    { id: 'vendor3', name: 'FastFix Maintenance' },
  ]);
  
  // Mock expenses with approval status - now including currency
  const [pendingExpenses] = useState<ExpenseWithStatus[]>([
    {
      id: 'exp1',
      date: format(new Date(), 'yyyy-MM-dd'),
      account_code: '5000',
      description: 'Lobby repair',
      amount: '250.00',
      currency: 'USD',
      unit_id: '',
      vendor_id: 'vendor3',
      payment_method: 'bank',
      reference_id: 'INV-12345',
      notes: 'Emergency repair',
      status: 'pending',
      submittedBy: 'John Smith',
      category: 'Building Maintenance',
      receiptUrl: 'https://placehold.co/400x600/png',
    },
    {
      id: 'exp2',
      date: format(new Date(Date.now() - 86400000), 'yyyy-MM-dd'), // Yesterday
      account_code: '5100',
      description: 'Water bill',
      amount: '120.50',
      currency: 'USD',
      unit_id: '',
      vendor_id: '',
      payment_method: 'bank',
      reference_id: 'BILL-98765',
      notes: '',
      status: 'pending',
      submittedBy: 'Maria Jones',
      category: 'Utilities',
      receiptUrl: 'https://placehold.co/400x600/png',
    },
    {
      id: 'exp3',
      date: format(new Date(Date.now() - 172800000), 'yyyy-MM-dd'), // 2 days ago
      account_code: '5200',
      description: 'Security camera installation',
      amount: '850.00',
      currency: 'USD',
      unit_id: '',
      vendor_id: 'vendor2',
      payment_method: 'bank',
      reference_id: 'SC-54321',
      notes: 'Installation of 3 new cameras',
      status: 'pending',
      submittedBy: 'David Johnson',
      category: 'Security',
      receiptUrl: 'https://placehold.co/400x600/png',
    },
  ]);
  
  return {
    accounts,
    units,
    vendors,
    pendingExpenses,
  };
};
