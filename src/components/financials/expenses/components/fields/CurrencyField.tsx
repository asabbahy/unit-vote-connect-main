
import React from 'react';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UseFormReturn } from 'react-hook-form';
import { ExpenseData } from '../../types/ExpenseTypes';

interface CurrencyFieldProps {
  form: UseFormReturn<ExpenseData>;
}

export const CurrencyField: React.FC<CurrencyFieldProps> = ({ form }) => {
  return (
    <FormField
      control={form.control}
      name="currency"
      render={({ field }) => (
        <FormItem className="w-1/3">
          <FormLabel>Currency</FormLabel>
          <FormControl>
            <Select
              value={field.value || 'USD'}
              onValueChange={field.onChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="EUR">EUR (€)</SelectItem>
                <SelectItem value="LBP">LBP (L£)</SelectItem>
              </SelectContent>
            </Select>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
