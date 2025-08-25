
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/services/financialService';
import { ReserveUtils } from './ReserveUtils';

interface ReserveSummaryProps {
  totalTargetAmount: number;
  totalCurrentBalance: number;
  overallFundingPercentage: number;
}

const ReserveSummary: React.FC<ReserveSummaryProps> = ({
  totalTargetAmount,
  totalCurrentBalance,
  overallFundingPercentage
}) => {
  return (
    <Card className="mb-6 bg-muted/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Reserve Funds Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Total Target Amount:</span>
            <span className="font-medium">{formatCurrency(totalTargetAmount)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Current Balance:</span>
            <span className="font-medium">{formatCurrency(totalCurrentBalance)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Funding Gap:</span>
            <span className="font-medium">
              {formatCurrency(totalTargetAmount - totalCurrentBalance)}
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span>Overall Funding:</span>
              <span>{overallFundingPercentage.toFixed(1)}%</span>
            </div>
            <Progress 
              value={overallFundingPercentage} 
              className={ReserveUtils.getStatusColor(overallFundingPercentage)} 
            />
            <div className="text-right text-sm text-muted-foreground">
              {ReserveUtils.getFundingStatus(overallFundingPercentage)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReserveSummary;
