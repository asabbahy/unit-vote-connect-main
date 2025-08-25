export type AccountCategory = 'asset' | 'liability' | 'revenue' | 'expense' | 'reserve' | 'equity';
export type PaymentMethod = 'cash' | 'bank' | 'online';
export type Currency = 'USD' | 'EUR' | 'LBP';

export interface CurrencyExchangeRate {
  from_currency: Currency;
  to_currency: Currency;
  rate: number;
  updated_at: string;
}

export interface ChartOfAccount {
  account_code: string;
  account_name: string;
  category: AccountCategory;
  parent_code: string | null;
  is_reserve: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface GeneralLedgerEntry {
  id: string;
  date: string;
  account_code: string;
  description: string;
  debit: number;
  credit: number;
  unit_id?: string;
  vendor_id?: string;
  reference_id?: string;
  payment_method?: PaymentMethod;
  currency?: Currency;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Budget {
  id: string;
  fiscal_year: number;
  account_code: string;
  budgeted_amount: number;
  approved: boolean;
  approval_date?: string;
  created_by: string;
  community_id: string;
  created_at: string;
  updated_at: string;
}

export interface UnitExpenseAllocation {
  id: string;
  unit_id: string;
  period: string; // YYYY-MM-01 format
  account_code: string;
  amount: number;
  payment_received: number;
  balance: number;
  created_at: string;
  updated_at: string;
}

export interface Reserve {
  id: string;
  name: string;
  linked_account_code: string;
  target_amount: number;
  current_balance: number;
  community_id: string;
  created_at: string;
  updated_at: string;
}

export interface TrialBalanceItem {
  account_code: string;
  account_name: string;
  category: AccountCategory;
  debit_total: number;
  credit_total: number;
  net_balance: number;
  type: 'Debit' | 'Credit';
}

export interface BudgetVsActualItem {
  account_code: string;
  account_name: string;
  category: AccountCategory;
  fiscal_year: number;
  budgeted_amount: number;
  actual_amount: number;
  variance: number;
  percent_utilized: number;
  status: 'On Target' | 'Attention Needed';
}

export interface UnitStatementItem {
  unit_id: string;
  unit_number: string;
  community_id: string;
  period: string;
  account_code: string;
  account_name: string;
  charged_amount: number;
  payment_received: number;
  balance: number;
  allocation_percentage: number;
}

export interface AccountHierarchy extends ChartOfAccount {
  children?: AccountHierarchy[];
  level: number;
}
