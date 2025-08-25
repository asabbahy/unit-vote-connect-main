
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChargeRateTable } from './ChargeRateTable';
import { Scale } from 'lucide-react';
import { useCommunity } from '@/context/CommunityContext';

interface ChargesTabProps {
  units?: any[];
}

export const ChargesTab: React.FC<ChargesTabProps> = ({ units = [] }) => {
  const { units: communityUnits } = useCommunity();
  
  // Use units from props if provided, otherwise use from context
  const displayUnits = units.length > 0 ? units : communityUnits;
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-terracotta" />
          Communal Charge Rates
        </CardTitle>
        <CardDescription>
          Configure how communal charges are distributed among units
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChargeRateTable units={displayUnits} />
      </CardContent>
    </Card>
  );
};
