
import React, { useMemo, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartOfAccount, AccountCategory } from '@/models/financial';

interface AccountFormValues {
  account_code: string;
  account_name: string;
  category: AccountCategory;
  parent_code: string | null;
  is_reserve: boolean;
}

interface AccountFormProps {
  formValues: AccountFormValues;
  setFormValues: React.Dispatch<React.SetStateAction<AccountFormValues>>;
  accounts: ChartOfAccount[];
  isEditing: boolean;
}

const AccountForm: React.FC<AccountFormProps> = ({
  formValues,
  setFormValues,
  accounts,
  isEditing
}) => {
  // Group accounts by category for easier selection
  const categorizedAccounts = useMemo(() => {
    const grouped = {
      asset: [] as ChartOfAccount[],
      liability: [] as ChartOfAccount[],
      equity: [] as ChartOfAccount[],
      revenue: [] as ChartOfAccount[],
      expense: [] as ChartOfAccount[],
      reserve: [] as ChartOfAccount[]
    };
    
    accounts.forEach(account => {
      if (account.category in grouped) {
        grouped[account.category as AccountCategory].push(account);
      }
    });
    
    // Sort each category by account code
    Object.keys(grouped).forEach(category => {
      grouped[category as AccountCategory].sort((a, b) => 
        a.account_code.localeCompare(b.account_code, undefined, { numeric: true })
      );
    });
    
    return grouped;
  }, [accounts]);

  // Category prefixes for auto-generating account codes
  const categoryPrefixes = useMemo(() => ({
    asset: '1',
    liability: '2',
    equity: '3',
    revenue: '4',
    expense: '5',
    reserve: '6'
  }), []);
  
  // Auto-generate account code based on selected parent and category
  useEffect(() => {
    if (isEditing) return; // Don't auto-generate codes when editing
    
    if (formValues.parent_code) {
      // Generate a nested account code based on parent
      const parentAccount = accounts.find(a => a.account_code === formValues.parent_code);
      if (parentAccount) {
        // Find the next available code number for this parent
        const siblings = accounts.filter(a => 
          a.parent_code === formValues.parent_code
        );
        
        if (siblings.length === 0) {
          // First child - append "01"
          setFormValues(prev => ({...prev, account_code: `${parentAccount.account_code}01`, category: parentAccount.category}));
        } else {
          // Find the highest numbered sibling and increment
          const siblingCodes = siblings.map(s => {
            // Extract the last digits from the account code
            const suffixMatch = s.account_code.match(/(\d+)$/);
            return suffixMatch ? parseInt(suffixMatch[1], 10) : 0;
          });
          
          const maxSuffix = Math.max(...siblingCodes);
          const nextSuffix = maxSuffix + 1;
          const suffixFormatted = nextSuffix.toString().padStart(2, '0');
          
          setFormValues(prev => ({...prev, account_code: `${parentAccount.account_code}${suffixFormatted}`, category: parentAccount.category}));
        }
      }
    } else if (formValues.category && !formValues.parent_code) {
      // Generate a top-level account code based on category
      const prefix = categoryPrefixes[formValues.category];
      
      // Find accounts with the same category prefix
      const sameCategory = accounts.filter(a => 
        !a.parent_code && a.account_code.startsWith(prefix)
      );
      
      if (sameCategory.length === 0) {
        // First account in this category - use basic format
        setFormValues(prev => ({...prev, account_code: `${prefix}0000`}));
      } else {
        // Find highest number in this category and increment
        const highestAccount = sameCategory.reduce((highest, current) => {
          return parseInt(current.account_code) > parseInt(highest.account_code) ? current : highest;
        }, sameCategory[0]);
        
        const nextCode = parseInt(highestAccount.account_code) + 100;
        setFormValues(prev => ({...prev, account_code: nextCode.toString()}));
      }
    }
  }, [formValues.category, formValues.parent_code, accounts, categoryPrefixes, isEditing, setFormValues]);
  
  return (
    <div className="grid gap-4 py-4">
      {/* Step 1: Where should this account be added? */}
      <div className="space-y-2">
        <Label htmlFor="parent_selection" className="text-lg font-medium">Step 1: Where should this account be added?</Label>
        <Select 
          value={formValues.parent_code || 'no_parent'} 
          onValueChange={value => setFormValues({
            ...formValues, 
            parent_code: value === 'no_parent' ? null : value
          })}
        >
          <SelectTrigger id="parent_selection">
            <SelectValue placeholder="Select where to add this account" />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            <SelectItem value="no_parent">Top Level (Main Category)</SelectItem>
            
            {/* Only show accounts by category, not empty dividers */}
            {/* Assets */}
            {categorizedAccounts.asset.length > 0 && (
              <>
                <SelectItem value="asset-header" disabled className="font-semibold text-blue-600">
                  Assets (Code: 1xxxx)
                </SelectItem>
                {categorizedAccounts.asset.map(account => (
                  <SelectItem key={account.account_code} value={account.account_code}>
                    {account.account_code} - {account.account_name}
                  </SelectItem>
                ))}
              </>
            )}
            
            {/* Liabilities */}
            {categorizedAccounts.liability.length > 0 && (
              <>
                <SelectItem value="liability-header" disabled className="font-semibold text-red-600">
                  Liabilities (Code: 2xxxx)
                </SelectItem>
                {categorizedAccounts.liability.map(account => (
                  <SelectItem key={account.account_code} value={account.account_code}>
                    {account.account_code} - {account.account_name}
                  </SelectItem>
                ))}
              </>
            )}
            
            {/* Equity */}
            {categorizedAccounts.equity.length > 0 && (
              <>
                <SelectItem value="equity-header" disabled className="font-semibold text-purple-600">
                  Equity (Code: 3xxxx)
                </SelectItem>
                {categorizedAccounts.equity.map(account => (
                  <SelectItem key={account.account_code} value={account.account_code}>
                    {account.account_code} - {account.account_name}
                  </SelectItem>
                ))}
              </>
            )}
            
            {/* Revenue */}
            {categorizedAccounts.revenue.length > 0 && (
              <>
                <SelectItem value="revenue-header" disabled className="font-semibold text-green-600">
                  Revenue (Code: 4xxxx)
                </SelectItem>
                {categorizedAccounts.revenue.map(account => (
                  <SelectItem key={account.account_code} value={account.account_code}>
                    {account.account_code} - {account.account_name}
                  </SelectItem>
                ))}
              </>
            )}
            
            {/* Expenses */}
            {categorizedAccounts.expense.length > 0 && (
              <>
                <SelectItem value="expense-header" disabled className="font-semibold text-orange-600">
                  Expenses (Code: 5xxxx)
                </SelectItem>
                {categorizedAccounts.expense.map(account => (
                  <SelectItem key={account.account_code} value={account.account_code}>
                    {account.account_code} - {account.account_name}
                  </SelectItem>
                ))}
              </>
            )}
            
            {/* Reserves */}
            {categorizedAccounts.reserve.length > 0 && (
              <>
                <SelectItem value="reserve-header" disabled className="font-semibold text-teal-600">
                  Reserves (Code: 6xxxx)
                </SelectItem>
                {categorizedAccounts.reserve.map(account => (
                  <SelectItem key={account.account_code} value={account.account_code}>
                    {account.account_code} - {account.account_name}
                  </SelectItem>
                ))}
              </>
            )}
            
          </SelectContent>
        </Select>
      </div>
      
      {/* Step 2: Select account category if it's a top-level account */}
      {!formValues.parent_code && (
        <div className="space-y-2">
          <Label htmlFor="category" className="text-lg font-medium">Step 2: Select account category</Label>
          <Select 
            value={formValues.category} 
            onValueChange={value => setFormValues({
              ...formValues, 
              category: value as AccountCategory
            })}
          >
            <SelectTrigger id="category">
              <SelectValue placeholder="Select account type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asset" className="text-blue-600">Asset (1xxxx)</SelectItem>
              <SelectItem value="liability" className="text-red-600">Liability (2xxxx)</SelectItem>
              <SelectItem value="equity" className="text-purple-600">Equity (3xxxx)</SelectItem>
              <SelectItem value="revenue" className="text-green-600">Revenue (4xxxx)</SelectItem>
              <SelectItem value="expense" className="text-orange-600">Expense (5xxxx)</SelectItem>
              <SelectItem value="reserve" className="text-teal-600">Reserve (6xxxx)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}
      
      {/* Step 3: Account Details */}
      <div className="space-y-2 mt-2 pt-2 border-t border-gray-200">
        <Label className="text-lg font-medium">Step 3: Account Details</Label>
        
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="account_code">Account Code</Label>
            <Input 
              id="account_code" 
              value={formValues.account_code} 
              onChange={e => setFormValues({...formValues, account_code: e.target.value})}
              placeholder="Auto-generated based on selection"
              readOnly={!isEditing}
              className={!isEditing ? "bg-gray-100" : ""}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="is_reserve">Reserve Account?</Label>
            <div className="flex items-center h-10 space-x-2">
              <Switch 
                id="is_reserve" 
                checked={formValues.is_reserve} 
                onCheckedChange={value => setFormValues({...formValues, is_reserve: value})}
              />
              <span>{formValues.is_reserve ? 'Yes' : 'No'}</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-2 mt-2">
          <Label htmlFor="account_name">Account Name</Label>
          <Input 
            id="account_name" 
            value={formValues.account_name} 
            onChange={e => setFormValues({...formValues, account_name: e.target.value})}
            placeholder="e.g. Electricity, Building Maintenance"
          />
        </div>
      </div>
    </div>
  );
};

export default AccountForm;
