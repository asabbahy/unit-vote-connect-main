
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RulesList } from './RulesList';
import { Building } from 'lucide-react';

export const RulesTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="h-5 w-5 text-terracotta" />
          Community Rules
        </CardTitle>
        <CardDescription>
          Define and manage special rules for unit charges and exceptions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RulesList />
      </CardContent>
    </Card>
  );
};
