
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartOfAccount } from '../../../../models/financial';

interface BasicInfoFieldsProps {
  date: string;
  account_code: string;
  description: string;
  accounts: ChartOfAccount[];
  onChange: (name: string, value: string) => void;
}

const BasicInfoFields: React.FC<BasicInfoFieldsProps> = ({
  date,
  account_code,
  description,
  accounts,
  onChange
}) => {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Transaction Date</Label>
          <Input 
            id="date" 
            type="date" 
            value={date} 
            onChange={e => onChange('date', e.target.value)}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="account_code">Account</Label>
          <Select 
            value={account_code || ''}
            onValueChange={value => onChange('account_code', value)}
            required
          >
            <SelectTrigger id="account_code">
              <SelectValue placeholder="Select account" />
            </SelectTrigger>
            <SelectContent>
              {accounts.map(account => (
                <SelectItem key={account.account_code} value={account.account_code}>
                  {account.account_code} - {account.account_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input 
          id="description" 
          value={description} 
          onChange={e => onChange('description', e.target.value)}
          placeholder="Enter transaction description"
          required
        />
      </div>
    </>
  );
};

export default BasicInfoFields;
