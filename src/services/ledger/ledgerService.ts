
import { GeneralLedgerEntry } from '../../models/financial';

// General Ledger - using mock data for now
export async function getLedgerEntries(
  startDate?: string, 
  endDate?: string,
  accountCode?: string,
  unitId?: string
): Promise<GeneralLedgerEntry[]> {
  return []; // For now, return empty array until database tables are created
}

export async function createLedgerEntry(entry: Partial<GeneralLedgerEntry>): Promise<GeneralLedgerEntry> {
  // Mock implementation
  const newEntry: GeneralLedgerEntry = {
    id: Math.random().toString(),
    date: entry.date || new Date().toISOString(),
    account_code: entry.account_code || '',
    description: entry.description || '',
    debit: entry.debit || 0,
    credit: entry.credit || 0,
    unit_id: entry.unit_id,
    vendor_id: entry.vendor_id,
    reference_id: entry.reference_id,
    payment_method: entry.payment_method,
    notes: entry.notes,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  return newEntry;
}
