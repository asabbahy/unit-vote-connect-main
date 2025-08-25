
import React from 'react';
import { Button } from '@/components/ui/button';
import { CardTitle } from '@/components/ui/card';
import { Plus, Download, Scan } from 'lucide-react';

interface LedgerHeaderProps {
  onShowDialog: () => void;
  onShowExpenseLogger: () => void;
  onExport: () => void;
}

const LedgerHeader: React.FC<LedgerHeaderProps> = ({
  onShowDialog,
  onShowExpenseLogger,
  onExport
}) => {
  return (
    <div className="flex flex-row items-center justify-between">
      <CardTitle>General Ledger</CardTitle>
      <div className="flex items-center gap-2">
        <Button onClick={onShowExpenseLogger} className="bg-green-600 hover:bg-green-700">
          <Scan size={16} className="mr-2" /> Log Expense
        </Button>
        <Button onClick={onShowDialog} className="bg-terracotta hover:bg-terracotta/90">
          <Plus size={16} className="mr-2" /> New Entry
        </Button>
        <Button variant="outline" onClick={onExport}>
          <Download size={16} className="mr-2" /> Export
        </Button>
      </div>
    </div>
  );
};

export default LedgerHeader;
