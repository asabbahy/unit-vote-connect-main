
import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ChartOfAccount } from '@/models/financial';
import ReserveForm from './ReserveForm';

interface ReserveFormValues {
  name: string;
  linked_account_code: string;
  target_amount: string;
  current_balance: string;
}

interface ReserveFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  formValues: ReserveFormValues;
  setFormValues: React.Dispatch<React.SetStateAction<ReserveFormValues>>;
  accounts: ChartOfAccount[];
  onSave: () => void;
}

const ReserveFormDialog: React.FC<ReserveFormDialogProps> = ({
  isOpen,
  onClose,
  formValues,
  setFormValues,
  accounts,
  onSave
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create Reserve Fund</DialogTitle>
          <DialogDescription>
            Set up a new reserve fund for future capital expenditures.
          </DialogDescription>
        </DialogHeader>
        
        <ReserveForm 
          formValues={formValues}
          setFormValues={setFormValues}
          accounts={accounts}
        />
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={onSave} 
            className="bg-terracotta hover:bg-terracotta/90"
            disabled={!formValues.name || !formValues.linked_account_code || !formValues.target_amount}
          >
            Create Reserve Fund
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ReserveFormDialog;
