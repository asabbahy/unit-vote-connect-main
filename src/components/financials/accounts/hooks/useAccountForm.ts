
import { useState } from 'react';
import { ChartOfAccount, AccountCategory } from '@/models/financial';

interface AccountFormValues {
  account_code: string;
  account_name: string;
  category: AccountCategory;
  parent_code: string | null;
  is_reserve: boolean;
}

/**
 * Hook for managing the account form values and state
 */
export const useAccountForm = () => {
  const [formValues, setFormValues] = useState<AccountFormValues>({
    account_code: '',
    account_name: '',
    category: 'expense',
    parent_code: null,
    is_reserve: false
  });
  
  const resetForm = () => {
    setFormValues({
      account_code: '',
      account_name: '',
      category: 'expense',
      parent_code: null,
      is_reserve: false
    });
  };
  
  const prepareFormForEdit = (account: ChartOfAccount) => {
    setFormValues({
      account_code: account.account_code,
      account_name: account.account_name,
      category: account.category,
      parent_code: account.parent_code,
      is_reserve: account.is_reserve
    });
    
    return formValues;
  };
  
  return {
    formValues,
    setFormValues,
    resetForm,
    prepareFormForEdit
  };
};
