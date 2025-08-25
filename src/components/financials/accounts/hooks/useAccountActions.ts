
import { useToast } from '@/hooks/use-toast';
import { ChartOfAccount } from '@/models/financial';
import { createAccount, updateAccount, deactivateAccount, importAccounts } from '@/services/accounts/accountService';

/**
 * Hook for account action handlers (create, update, deactivate, import)
 */
export const useAccountActions = (onSuccess?: () => void) => {
  const { toast } = useToast();
  
  /**
   * Handle creating or updating an account
   */
  const handleCreateAccount = async (formData: Partial<ChartOfAccount>, isEditing: boolean): Promise<boolean> => {
    try {
      if (isEditing) {
        if (!formData.account_code) return false;
        await updateAccount(formData.account_code, formData);
        
        toast({
          title: 'Account Updated',
          description: `Account ${formData.account_code} was updated successfully`
        });
      } else {
        await createAccount(formData);
        toast({
          title: 'Account Created',
          description: `Account ${formData.account_code} was created successfully`
        });
      }
      
      if (onSuccess) onSuccess();
      return true;
    } catch (error) {
      toast({
        title: 'Error',
        description: `Failed to ${isEditing ? 'update' : 'create'} account: ${error instanceof Error ? error.message : String(error)}`,
        variant: 'destructive'
      });
      console.error('Account action failed:', error);
      return false;
    }
  };
  
  /**
   * Handle deactivating an account
   */
  const handleDeactivateAccount = async (accountCode: string): Promise<boolean> => {
    try {
      await deactivateAccount(accountCode);
      
      toast({
        title: 'Account Deactivated',
        description: `Account ${accountCode} was deactivated`
      });
      
      if (onSuccess) onSuccess();
      return true;
    } catch (error) {
      toast({
        title: 'Error',
        description: `Failed to deactivate account: ${error instanceof Error ? error.message : String(error)}`,
        variant: 'destructive'
      });
      console.error('Failed to deactivate account:', error);
      return false;
    }
  };
  
  /**
   * Handle importing multiple accounts
   */
  const handleImportAccounts = async (accounts: ChartOfAccount[], overwrite = false): Promise<boolean> => {
    try {
      if (accounts.length === 0) {
        toast({
          title: 'Nothing to Import',
          description: 'No valid accounts found to import',
          variant: 'destructive'
        });
        return false;
      }

      const result = await importAccounts(accounts, overwrite);
      
      // Create detailed message
      let message;
      
      if (result.added === 0 && result.updated === 0 && result.skipped > 0) {
        // All accounts were skipped
        message = `No accounts were imported. ${result.skipped} accounts already exist and were skipped.`;
        
        toast({
          title: 'Import Completed - No Changes',
          description: message,
          variant: 'default'
        });
      } else {
        // Some accounts were added or updated
        message = `${result.added} accounts added`;
        if (result.updated > 0) message += `, ${result.updated} updated`;
        if (result.skipped > 0) message += `, ${result.skipped} skipped`;
        
        toast({
          title: 'Import Successful',
          description: message,
        });
      }
      
      console.log('Import result:', result);
      
      if (onSuccess) onSuccess();
      return true;
    } catch (error) {
      console.error('Failed to import accounts:', error);
      toast({
        title: 'Import Failed',
        description: error instanceof Error ? error.message : 'Failed to import accounts',
        variant: 'destructive'
      });
      return false;
    }
  };
  
  return {
    handleCreateAccount,
    handleDeactivateAccount,
    handleImportAccounts
  };
};
