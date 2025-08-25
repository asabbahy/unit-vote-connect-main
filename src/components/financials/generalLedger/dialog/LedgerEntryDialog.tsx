
import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import LedgerEntryForm from '../LedgerEntryForm';
import LedgerEntryDialogHeader from './LedgerEntryDialogHeader';
import LedgerEntryDialogFooter from './LedgerEntryDialogFooter';
import { PaymentMethod } from '../../../../models/financial';

interface LedgerEntryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  formValues: {
    date: string;
    account_code: string;
    description: string;
    debit: string;
    credit: string;
    unit_id: string;
    vendor_id: string;
    reference_id: string;
    payment_method: PaymentMethod | '' | 'no_method';
    notes: string;
  };
  setFormValues: (values: any) => void;
  accounts: any[];
  units: any[];
  vendors: any[];
  onSave: () => void;
}

const LedgerEntryDialog: React.FC<LedgerEntryDialogProps> = ({
  isOpen,
  onClose,
  formValues,
  setFormValues,
  accounts,
  units,
  vendors,
  onSave
}) => {
  // Determine if form is valid for enabling the save button
  const isFormValid = Boolean(
    formValues.date && 
    formValues.account_code && 
    formValues.description && 
    (formValues.debit || formValues.credit)
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <LedgerEntryDialogHeader />
        
        <LedgerEntryForm 
          formValues={formValues}
          setFormValues={setFormValues}
          accounts={accounts}
          units={units}
          vendors={vendors}
        />
        
        <LedgerEntryDialogFooter 
          onClose={onClose}
          onSave={onSave}
          isValid={isFormValid}
        />
      </DialogContent>
    </Dialog>
  );
};

export default LedgerEntryDialog;
