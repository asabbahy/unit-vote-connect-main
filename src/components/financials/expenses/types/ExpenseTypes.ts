
import { Currency, PaymentMethod } from '../../../../models/financial';

export type ExpenseData = {
  date: string;
  account_code: string;
  description: string;
  amount: string;
  currency: Currency | '';
  unit_id: string;
  vendor_id: string;
  reference_id: string;
  payment_method: PaymentMethod | '' | 'no_method';
  notes: string;
};

export type ExpenseStatus = 'pending' | 'approved' | 'rejected';

export interface ExpenseWithStatus extends ExpenseData {
  id: string;
  status: ExpenseStatus;
  submittedBy?: string;
  category?: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  receiptUrl?: string;
}

