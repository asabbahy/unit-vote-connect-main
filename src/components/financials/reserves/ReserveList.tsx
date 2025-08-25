
import React from 'react';
import { Reserve, ChartOfAccount } from '@/models/financial';
import ReserveCard from './ReserveCard';
import { ReserveUtils } from './ReserveUtils';

interface ReserveListProps {
  reserves: Reserve[];
  accounts: ChartOfAccount[];
}

const ReserveList: React.FC<ReserveListProps> = ({ reserves, accounts }) => {
  if (!reserves || reserves.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No reserve funds found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {reserves.map(reserve => {
        const account = accounts.find(a => a.account_code === reserve.linked_account_code);
        const fundingPercentage = ReserveUtils.calculateFundingPercentage(
          reserve.target_amount, 
          reserve.current_balance
        );
        
        return (
          <ReserveCard 
            key={reserve.id}
            reserve={reserve}
            account={account}
            fundingPercentage={fundingPercentage}
          />
        );
      })}
    </div>
  );
};

export default ReserveList;
