
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ExpenseData } from '../types/ExpenseTypes';

// Create schema for form validation
const expenseFormSchema = z.object({
  date: z.string().min(1, { message: "Date is required" }),
  account_code: z.string().min(1, { message: "Account is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  amount: z.string().min(1, { message: "Amount is required" }),
  unit_id: z.string().optional(),
  vendor_id: z.string().optional(),
  reference_id: z.string().optional(),
  payment_method: z.string().optional(),
  notes: z.string().optional(),
});

// Export the type for use in other components
export type ExpenseFormValues = z.infer<typeof expenseFormSchema>;

export const useExpenseForm = (initialData: ExpenseData, onSubmit: (data: ExpenseData) => void) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Initialize form with provided initial data
  const form = useForm<ExpenseData>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: initialData || {
      date: '',
      account_code: '',
      description: '',
      amount: '',
      unit_id: '',
      vendor_id: '',
      reference_id: '',
      payment_method: '',
      notes: ''
    }
  });
  
  // Update form values when initialData changes
  useEffect(() => {
    if (initialData) {
      console.log("useExpenseForm: Resetting form with new initialData:", initialData);
      form.reset(initialData);
    }
  }, [initialData, form]);
  
  // Handle form submission
  const handleSubmit = async (data: ExpenseData) => {
    try {
      setIsSubmitting(true);
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return {
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
    isSubmitting
  };
};

export default useExpenseForm;
