
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, FormProvider } from 'react-hook-form';
import { profileSchema, CommunityProfileFormValues } from './CommunityProfileSchema';
import { Form } from '@/components/ui/form';
import { GeneralInfoFields } from './community/GeneralInfoFields';
import { DescriptionField } from './community/DescriptionField';
import { GovernanceFields } from './community/GovernanceFields';

interface CommunityProfileTabProps {
  communityName?: string;
  communityAddress?: string;
}

export const CommunityProfileTab: React.FC<CommunityProfileTabProps> = ({
  communityName,
  communityAddress,
}) => {
  const form = useForm<CommunityProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: communityName || 'Sunset Heights',
      address: communityAddress || '123 Palm Avenue, Miami, FL',
      fiscalYear: '2025-01',
      votingThreshold: 51,
      description: 'Luxury beachfront condominiums with full amenities and dedicated staff.',
      buildingType: 'Condominium',
      constructionYear: '2015',
      totalArea: '15000',
    },
  });
  
  const onSubmit = (values: CommunityProfileFormValues) => {
    console.log('Saving community settings:', values);
    // In a real implementation, this would save to the backend
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-terracotta" />
          Community Profile
        </CardTitle>
        <CardDescription>
          Configure basic information about your community
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <GeneralInfoFields />
            <DescriptionField />
            <GovernanceFields />
            <Button className="bg-terracotta hover:bg-terracotta/90" type="submit">
              Save Changes
            </Button>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
};

