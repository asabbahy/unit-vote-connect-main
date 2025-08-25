
import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ChartOfAccount, AccountCategory } from '@/models/financial';
import AccountForm from './AccountForm';
import { useToast } from '@/hooks/use-toast';

interface AccountFormValues {
  account_code: string;
  account_name: string;
  category: AccountCategory;
  parent_code: string | null;
  is_reserve: boolean;
}

interface AccountDialogProps {
  isOpen: boolean;
  onClose: () => void;
  formValues: AccountFormValues;
  setFormValues: React.Dispatch<React.SetStateAction<AccountFormValues>>;
  isEditing: boolean;
  accounts: ChartOfAccount[];
  onSave: () => void;
}

const AccountDialog: React.FC<AccountDialogProps> = ({
  isOpen,
  onClose,
  formValues,
  setFormValues,
  isEditing,
  accounts,
  onSave,
}) => {
  const { toast } = useToast();
  
  const handleSave = () => {
    // Basic validation
    if (!formValues.account_code.trim()) {
      toast({
        title: "Validation Error",
        description: "Account code is required",
        variant: "destructive"
      });
      return;
    }
    
    if (!formValues.account_name.trim()) {
      toast({
        title: "Validation Error",
        description: "Account name is required",
        variant: "destructive"
      });
      return;
    }
    
    // Check for duplicate account code if creating new
    if (!isEditing && accounts.some(acc => acc.account_code === formValues.account_code)) {
      toast({
        title: "Validation Error",
        description: `Account code ${formValues.account_code} already exists`,
        variant: "destructive"
      });
      return;
    }
    
    onSave();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Account' : 'Create New Account'}</DialogTitle>
          <DialogDescription>
            First select where you want to add this account, then provide the account details.
          </DialogDescription>
        </DialogHeader>
        
        <AccountForm
          formValues={formValues}
          setFormValues={setFormValues}
          accounts={accounts}
          isEditing={isEditing}
        />
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-terracotta hover:bg-terracotta/90">
            {isEditing ? 'Update Account' : 'Create Account'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AccountDialog;
