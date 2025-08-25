
import React, { useEffect, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartOfAccount } from '@/models/financial';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface ReserveFormValues {
  name: string;
  linked_account_code: string;
  target_amount: string;
  current_balance: string;
}

interface ReserveFormProps {
  formValues: ReserveFormValues;
  setFormValues: React.Dispatch<React.SetStateAction<ReserveFormValues>>;
  accounts: ChartOfAccount[];
}

const ReserveForm: React.FC<ReserveFormProps> = ({ formValues, setFormValues, accounts }) => {
  // Filter for only reserve accounts and sort them by account_code
  const reserveAccounts = accounts
    .filter(account => account.is_reserve)
    .sort((a, b) => a.account_code.localeCompare(b.account_code, undefined, { numeric: true }));
  
  return (
    <div className="grid gap-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="name">Fund Name</Label>
        <Input 
          id="name" 
          value={formValues.name} 
          onChange={e => setFormValues({...formValues, name: e.target.value})}
          placeholder="e.g. Roof Replacement Fund"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="linked_account_code">Linked Reserve Account</Label>
        {reserveAccounts.length === 0 ? (
          <Alert variant="default" className="bg-amber-50 border-amber-300">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertDescription>
              No reserve accounts found. Please create reserve accounts in the Chart of Accounts section first.
            </AlertDescription>
          </Alert>
        ) : (
          <Select 
            value={formValues.linked_account_code || ''}
            onValueChange={value => setFormValues({...formValues, linked_account_code: value})}
          >
            <SelectTrigger id="linked_account_code">
              <SelectValue placeholder="Select reserve account" />
            </SelectTrigger>
            <SelectContent>
              {reserveAccounts.map(account => (
                <SelectItem key={account.account_code} value={account.account_code}>
                  {account.account_code} - {account.account_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="target_amount">Target Amount</Label>
        <Input 
          id="target_amount" 
          type="number" 
          min="0"
          step="0.01"
          value={formValues.target_amount} 
          onChange={e => setFormValues({...formValues, target_amount: e.target.value})}
          placeholder="0.00"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="current_balance">Starting Balance (Optional)</Label>
        <Input 
          id="current_balance" 
          type="number" 
          min="0"
          step="0.01"
          value={formValues.current_balance} 
          onChange={e => setFormValues({...formValues, current_balance: e.target.value})}
          placeholder="0.00"
        />
      </div>
    </div>
  );
};

export default ReserveForm;
