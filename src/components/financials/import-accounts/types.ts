
import { ChartOfAccount } from '@/models/financial';

// Define types used across the import accounts components
export interface ColumnMapping {
  csvColumn: string;
  accountField: string;
  required?: boolean;
}

export interface ImportAccountsDialogProps {
  open: boolean;
  onClose: () => void;
  onImport: (accounts: ChartOfAccount[], overwrite?: boolean) => void;
  existingAccounts?: ChartOfAccount[];
}

export type ImportStep = 'upload' | 'map' | 'preview' | 'import';

export const DEFAULT_MAPPINGS: ColumnMapping[] = [
  { csvColumn: '', accountField: 'account_code', required: true },
  { csvColumn: '', accountField: 'account_name', required: true },
  { csvColumn: '', accountField: 'category', required: true },
  { csvColumn: '', accountField: 'parent_code' },
  { csvColumn: '', accountField: 'is_reserve' },
  { csvColumn: '', accountField: 'is_active' }
];

export const FIELD_LABELS: Record<string, string> = {
  'account_code': 'Account Code',
  'account_name': 'Account Name',
  'category': 'Category',
  'parent_code': 'Parent Code',
  'is_reserve': 'Is Reserve',
  'is_active': 'Is Active'
};
