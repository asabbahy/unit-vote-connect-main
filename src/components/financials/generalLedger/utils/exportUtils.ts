
import { format } from 'date-fns';
import { GeneralLedgerEntry, ChartOfAccount } from '../../../../models/financial';

export const exportLedgerToCsv = (
  entries: GeneralLedgerEntry[],
  accounts: ChartOfAccount[],
  units: any[],
  vendors: any[]
) => {
  // Create CSV content
  let csvContent = "Date,Account Code,Account Name,Description,Debit,Credit,Balance,Unit,Vendor,Reference,Payment Method\n";
  
  entries.forEach(entry => {
    const account = accounts.find(a => a.account_code === entry.account_code);
    const unit = units.find(u => u.id === entry.unit_id);
    const vendor = vendors.find(v => v.id === entry.vendor_id);
    
    csvContent += [
      format(new Date(entry.date), 'yyyy-MM-dd'),
      entry.account_code,
      account?.account_name || '',
      `"${entry.description}"`,
      entry.debit,
      entry.credit,
      entry.debit - entry.credit,
      unit ? `Unit ${unit.number}` : '',
      vendor?.name || '',
      entry.reference_id || '',
      entry.payment_method || ''
    ].join(',') + '\n';
  });
  
  // Create download link
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `ledger_${format(new Date(), 'yyyyMMdd')}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
