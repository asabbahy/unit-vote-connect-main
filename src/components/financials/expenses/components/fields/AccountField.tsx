
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartOfAccount } from '../../../../../models/financial';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { ExpenseData } from '../../types/ExpenseTypes';

interface AccountFieldProps {
  form: UseFormReturn<ExpenseData>;
  accounts: ChartOfAccount[];
}

export const AccountField: React.FC<AccountFieldProps> = ({ form, accounts }) => {
  // Filter accounts to only show expense accounts
  const expenseAccounts = accounts.filter(account => account.category === 'expense');
  
  return (
    <FormField
      control={form.control}
      name="account_code"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Expense Category</FormLabel>
          <Select 
            onValueChange={field.onChange} 
            defaultValue={field.value || undefined}
            value={field.value || undefined}
          >
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select expense category" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {expenseAccounts.length > 0 ? (
                expenseAccounts.map(account => (
                  <SelectItem key={account.account_code} value={account.account_code}>
                    {account.account_code} - {account.account_name}
                  </SelectItem>
                ))
              ) : (
                <SelectItem value="no-accounts-available" disabled>
                  No expense accounts available
                </SelectItem>
              )}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default AccountField;
