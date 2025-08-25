
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Reserve, ChartOfAccount } from '@/models/financial';
import { formatCurrency } from '@/services/financialService';
import { ReserveUtils } from './ReserveUtils';

interface ReserveCardProps {
  reserve: Reserve;
  account?: ChartOfAccount;
  fundingPercentage: number;
}

const ReserveCard: React.FC<ReserveCardProps> = ({ reserve, account, fundingPercentage }) => {
  return (
    <Card className="card-hover">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex justify-between items-center">
          <span>{reserve.name}</span>
          <span className="text-sm font-normal text-muted-foreground">
            {account ? `${account.account_code} - ${account.account_name}` : ''}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Target:</span>
            <span className="font-medium">{formatCurrency(reserve.target_amount)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Balance:</span>
            <span className="font-medium">{formatCurrency(reserve.current_balance)}</span>
          </div>
          <div className="space-y-1">
            <Progress 
              value={fundingPercentage} 
              className={ReserveUtils.getStatusColor(fundingPercentage)} 
            />
            <div className="flex justify-between text-sm">
              <span>{ReserveUtils.getFundingStatus(fundingPercentage)}</span>
              <span>{fundingPercentage.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReserveCard;
