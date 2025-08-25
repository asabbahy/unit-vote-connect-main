
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { CommunityProfileFormValues } from '../CommunityProfileSchema';

export const GovernanceFields = () => {
  const form = useFormContext<CommunityProfileFormValues>();

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="fiscalYear"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Fiscal Year Start</FormLabel>
            <FormControl>
              <Input {...field} type="month" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="votingThreshold"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Voting Approval Threshold</FormLabel>
            <div className="flex items-center gap-2">
              <FormControl>
                <Input {...field} type="number" min="1" max="100" />
              </FormControl>
              <span>%</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Percentage of voting weight required to approve proposals
            </p>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};
