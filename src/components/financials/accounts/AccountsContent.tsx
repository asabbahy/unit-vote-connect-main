
import React from 'react';
import AccountList from './AccountList';
import { AccountHierarchy, ChartOfAccount } from '@/models/financial';
import { Skeleton } from '@/components/ui/skeleton';

interface AccountsContentProps {
  isLoading: boolean;
  hierarchicalAccounts: AccountHierarchy[];
  expandedAccounts: Set<string>;
  onToggleExpand: (accountCode: string) => void;
  onEditAccount: (account: ChartOfAccount) => void;
  onDeactivateAccount: (accountCode: string) => void;
}

const AccountsContent: React.FC<AccountsContentProps> = ({
  isLoading,
  hierarchicalAccounts,
  expandedAccounts,
  onToggleExpand,
  onEditAccount,
  onDeactivateAccount
}) => {
  // Better loading state with skeletons
  if (isLoading) {
    return (
      <div className="mt-2">
        <div className="space-y-2">
          {Array(5).fill(0).map((_, i) => (
            <Skeleton key={`skeleton-${i}`} className="h-12 w-full" />
          ))}
        </div>
      </div>
    );
  }

  // Check for empty accounts
  if (!hierarchicalAccounts || hierarchicalAccounts.length === 0) {
    return (
      <div className="flex justify-center py-8 text-gray-500">
        No accounts found. Create a new account to get started.
      </div>
    );
  }

  return (
    <div className="mt-2">
      <AccountList
        accounts={hierarchicalAccounts}
        expandedAccounts={expandedAccounts}
        onToggleExpand={onToggleExpand}
        onEditAccount={onEditAccount}
        onDeactivateAccount={onDeactivateAccount}
      />
    </div>
  );
};

export default AccountsContent;
