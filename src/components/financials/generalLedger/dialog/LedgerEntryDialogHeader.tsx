
import React from 'react';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const LedgerEntryDialogHeader: React.FC = () => {
  return (
    <DialogHeader>
      <DialogTitle>Create Ledger Entry</DialogTitle>
      <DialogDescription>
        Enter the transaction details for the new ledger entry.
      </DialogDescription>
    </DialogHeader>
  );
};

export default LedgerEntryDialogHeader;
