
import React from 'react';
import { Button } from '@/components/ui/button';
import { DialogFooter } from '@/components/ui/dialog';

interface LedgerEntryDialogFooterProps {
  onClose: () => void;
  onSave: () => void;
  isValid: boolean;
}

const LedgerEntryDialogFooter: React.FC<LedgerEntryDialogFooterProps> = ({
  onClose,
  onSave,
  isValid
}) => {
  return (
    <DialogFooter>
      <Button variant="outline" onClick={onClose}>
        Cancel
      </Button>
      <Button 
        onClick={onSave} 
        className="bg-terracotta hover:bg-terracotta/90"
        disabled={!isValid}
      >
        Record Transaction
      </Button>
    </DialogFooter>
  );
};

export default LedgerEntryDialogFooter;
