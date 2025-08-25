
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PaymentMethod } from '../../../../models/financial';

interface ReferenceFieldsProps {
  reference_id: string;
  payment_method: PaymentMethod | '' | 'no_method';
  notes: string;
  onChange: (name: string, value: string) => void;
}

const ReferenceFields: React.FC<ReferenceFieldsProps> = ({
  reference_id,
  payment_method,
  notes,
  onChange
}) => {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="reference_id">Reference ID (Optional)</Label>
          <Input 
            id="reference_id" 
            value={reference_id} 
            onChange={e => onChange('reference_id', e.target.value)}
            placeholder="Invoice #, Check #, etc."
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="payment_method">Payment Method (Optional)</Label>
          <Select 
            value={payment_method} 
            onValueChange={value => onChange('payment_method', value)}
          >
            <SelectTrigger id="payment_method">
              <SelectValue placeholder="Select method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="no_payment_method">None</SelectItem>
              <SelectItem value="cash">Cash</SelectItem>
              <SelectItem value="bank">Bank Transfer</SelectItem>
              <SelectItem value="online">Online Payment</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="notes">Notes (Optional)</Label>
        <Textarea 
          id="notes" 
          value={notes} 
          onChange={e => onChange('notes', e.target.value)}
          placeholder="Additional notes about this transaction"
          rows={3}
        />
      </div>
    </>
  );
};

export default ReferenceFields;
