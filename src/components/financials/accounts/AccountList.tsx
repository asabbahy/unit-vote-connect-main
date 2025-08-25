
import React from 'react';
import AccountItem from './AccountItem';
import { AccountHierarchy, ChartOfAccount } from '@/models/financial';
import { Table, TableBody } from '@/components/ui/table';
import AccountsTableHeader from './AccountsTableHeader';

interface AccountListProps {
  accounts: AccountHierarchy[];
  expandedAccounts: Set<string>;
  onToggleExpand: (accountCode: string) => void;
  onEditAccount: (account: ChartOfAccount) => void;
  onDeactivateAccount: (accountCode: string) => void;
}

const AccountList: React.FC<AccountListProps> = ({
  accounts,
  expandedAccounts,
  onToggleExpand,
  onEditAccount,
  onDeactivateAccount
}) => {
  if (!accounts || accounts.length === 0) return null;
  
  // Recursive function to render hierarchical accounts
  const renderAccounts = (accounts: AccountHierarchy[], depth = 0) => {
    return accounts.map(account => (
      <React.Fragment key={account.account_code}>
        <AccountItem
          account={account}
          isExpanded={expandedAccounts.has(account.account_code)}
          depth={depth}
          onToggleExpand={() => onToggleExpand(account.account_code)}
          onEditAccount={() => onEditAccount(account)}
          onDeactivateAccount={() => onDeactivateAccount(account.account_code)}
        />
        {account.children && 
         expandedAccounts.has(account.account_code) && 
         account.children.length > 0 && 
         renderAccounts(account.children, depth + 1)}
      </React.Fragment>
    ));
  };

  return (
    <Table>
      <AccountsTableHeader />
      <TableBody>
        {renderAccounts(accounts)}
      </TableBody>
    </Table>
  );
};

export default AccountList;
