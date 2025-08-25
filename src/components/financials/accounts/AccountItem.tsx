
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronDown, Edit, Trash2 } from 'lucide-react';
import { AccountHierarchy, ChartOfAccount } from '@/models/financial';
import { TableCell, TableRow } from '@/components/ui/table';

interface AccountItemProps {
  account: AccountHierarchy;
  depth?: number;
  isExpanded: boolean;
  onToggleExpand: (accountCode: string) => void;
  onEditAccount: (account: ChartOfAccount) => void;
  onDeactivateAccount: (accountCode: string) => void;
}

// Array of main account codes to be highlighted - only top level accounts
const PROTECTED_ACCOUNT_CODES = ['10000', '30000', '40000', '50000', '60000', '70000', '80000', '90000'];

const AccountItem: React.FC<AccountItemProps> = ({
  account,
  depth = 0,
  isExpanded,
  onToggleExpand,
  onEditAccount,
  onDeactivateAccount,
}) => {
  const hasChildren = account.children && account.children.length > 0;
  // Only top-level accounts are considered main accounts
  const isMainAccount = PROTECTED_ACCOUNT_CODES.includes(account.account_code) && account.parent_code === null;
  // Check if this is a protected account that shouldn't be deleted
  const isProtectedAccount = PROTECTED_ACCOUNT_CODES.includes(account.account_code);
  
  // Create separate handler functions to prevent event bubbling issues
  const handleExpandClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Stop event propagation
    onToggleExpand(account.account_code);
  };
  
  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Stop event propagation
    onEditAccount(account);
  };
  
  const handleDeactivateClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Stop event propagation
    onDeactivateAccount(account.account_code);
  };
  
  return (
    <TableRow
      className={`${!account.is_active ? 'text-gray-400' : ''} ${isMainAccount ? 'font-bold bg-gray-50' : ''}`}
    >
      <TableCell className="w-[200px]">
        <div className="flex items-center" style={{ paddingLeft: `${depth * 16}px` }}>
          {hasChildren ? (
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-0 mr-2 h-6 w-6" 
              onClick={handleExpandClick}
              type="button"
            >
              {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </Button>
          ) : (
            <div className="w-6 mr-2"></div>
          )}
          {account.account_code}
        </div>
      </TableCell>
      
      <TableCell className="w-[200px]">{account.account_name}</TableCell>
      <TableCell className="w-[200px] capitalize">{account.category}</TableCell>
      <TableCell className="w-[100px] text-center">{account.is_reserve ? 'Yes' : 'No'}</TableCell>
      
      <TableCell className="w-[100px] text-right">
        <div className="flex items-center justify-end space-x-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={handleEditClick}
            type="button"
          >
            <Edit size={16} />
          </Button>
          
          {isProtectedAccount ? (
            <div className="w-9 h-9"></div>
          ) : (
            <Button 
              variant="ghost" 
              size="sm"
              className="text-red-500"
              onClick={handleDeactivateClick}
              type="button"
              disabled={!account.is_active}
            >
              <Trash2 size={16} />
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
};

export default AccountItem;
