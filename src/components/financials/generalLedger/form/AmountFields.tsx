
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface AmountFieldsProps {
  debit: string;
  credit: string;
  onChange: (name: string, value: string, clearOpposite?: boolean) => void;
}

const AmountFields: React.FC<AmountFieldsProps> = ({
  debit,
  credit,
  onChange
}) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="debit">Debit</Label>
        <Input 
          id="debit" 
          type="number" 
          min="0"
          step="0.01"
          value={debit} 
          onChange={e => {
            const value = e.target.value;
            onChange('debit', value, !!value);
          }}
          placeholder="0.00"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="credit">Credit</Label>
        <Input 
          id="credit" 
          type="number"
          min="0"
          step="0.01"
          value={credit} 
          onChange={e => {
            const value = e.target.value;
            onChange('credit', value, !!value);
          }}
          placeholder="0.00"
        />
      </div>
    </div>
  );
};

export default AmountFields;
