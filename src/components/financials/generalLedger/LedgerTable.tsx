
import React from 'react';
import { format } from 'date-fns';
import { GeneralLedgerEntry, ChartOfAccount } from '../../../models/financial';
import { formatCurrency } from '../../../services/financialService';

interface LedgerTableProps {
  entries: GeneralLedgerEntry[];
  accounts: ChartOfAccount[];
  units: any[];
  vendors: any[];
  isLoading: boolean;
}

const LedgerTable: React.FC<LedgerTableProps> = ({
  entries,
  accounts,
  units,
  vendors,
  isLoading
}) => {
  if (isLoading) {
    return <div className="flex justify-center py-8">Loading...</div>;
  }

  if (entries.length === 0) {
    return (
      <div className="flex justify-center py-8 text-gray-500">
        No ledger entries found. Adjust filters or add new entries.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2">Date</th>
            <th className="text-left py-2">Account</th>
            <th className="text-left py-2">Description</th>
            <th className="text-right py-2">Debit</th>
            <th className="text-right py-2">Credit</th>
            <th className="text-right py-2">Balance</th>
            <th className="text-left py-2">Unit</th>
            <th className="text-left py-2">Vendor</th>
            <th className="text-left py-2">Reference</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(entry => {
            const account = accounts.find(a => a.account_code === entry.account_code);
            const unit = units.find(u => u.id === entry.unit_id);
            const vendor = vendors.find(v => v.id === entry.vendor_id);
            
            return (
              <tr key={entry.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{format(new Date(entry.date), 'yyyy-MM-dd')}</td>
                <td className="py-2">{entry.account_code} - {account?.account_name}</td>
                <td className="py-2">{entry.description}</td>
                <td className="py-2 text-right">{entry.debit > 0 ? formatCurrency(entry.debit) : ''}</td>
                <td className="py-2 text-right">{entry.credit > 0 ? formatCurrency(entry.credit) : ''}</td>
                <td className="py-2 text-right">{formatCurrency(entry.debit - entry.credit)}</td>
                <td className="py-2">{unit ? `Unit ${unit.number}` : ''}</td>
                <td className="py-2">{vendor?.name || ''}</td>
                <td className="py-2">{entry.reference_id || ''}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default LedgerTable;
