
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { CommunityProfileFormValues } from '../CommunityProfileSchema';

export const DescriptionField = () => {
  const form = useFormContext<CommunityProfileFormValues>();

  return (
    <FormField
      control={form.control}
      name="description"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Building Description</FormLabel>
          <FormControl>
            <Textarea {...field} rows={4} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
