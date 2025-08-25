
import React from 'react';
import { ChartOfAccount } from '../../../models/financial';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface LedgerFiltersProps {
  filters: {
    startDate: string;
    endDate: string;
    accountCode: string;
    unitId: string;
  };
  accounts: ChartOfAccount[];
  units: any[];
  onFilterChange: (name: string, value: string) => void;
}

const LedgerFilters: React.FC<LedgerFiltersProps> = ({
  filters,
  accounts,
  units,
  onFilterChange
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div>
        <Label htmlFor="startDate">Start Date</Label>
        <Input 
          id="startDate" 
          type="date" 
          value={filters.startDate} 
          onChange={e => onFilterChange('startDate', e.target.value)} 
        />
      </div>
      <div>
        <Label htmlFor="endDate">End Date</Label>
        <Input 
          id="endDate" 
          type="date" 
          value={filters.endDate} 
          onChange={e => onFilterChange('endDate', e.target.value)} 
        />
      </div>
      <div>
        <Label htmlFor="accountCode">Account</Label>
        <Select 
          value={filters.accountCode} 
          onValueChange={value => onFilterChange('accountCode', value)}
        >
          <SelectTrigger id="accountCode">
            <SelectValue placeholder="All accounts" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All accounts</SelectItem>
            {accounts.map(account => (
              <SelectItem key={account.account_code} value={account.account_code}>
                {account.account_code} - {account.account_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="unitId">Unit</Label>
        <Select 
          value={filters.unitId} 
          onValueChange={value => onFilterChange('unitId', value)}
        >
          <SelectTrigger id="unitId">
            <SelectValue placeholder="All units" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All units</SelectItem>
            {units.map(unit => (
              <SelectItem key={unit.id} value={unit.id}>
                Unit {unit.number}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default LedgerFilters;
