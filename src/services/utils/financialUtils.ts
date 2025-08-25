
import { ChartOfAccount, AccountHierarchy } from '../../models/financial';

/**
 * Sort accounts by account code in ascending numeric order
 */
export function sortAccountsByCode(accounts: ChartOfAccount[]): ChartOfAccount[] {
  return [...accounts].sort((a, b) => 
    a.account_code.localeCompare(b.account_code, undefined, { numeric: true })
  );
}

/**
 * Build account hierarchy from flat accounts list
 * This improved implementation ensures proper nesting of accounts
 */
export function buildAccountHierarchy(accounts: ChartOfAccount[]): AccountHierarchy[] {
  const accountMap: Record<string, AccountHierarchy> = {};
  const rootAccounts: AccountHierarchy[] = [];
  
  // First pass: create AccountHierarchy objects and store in map
  accounts.forEach(account => {
    accountMap[account.account_code] = {
      ...account,
      children: [],
      level: 0
    };
  });
  
  // Second pass: build hierarchy
  for (const account of accounts) {
    const accountNode = accountMap[account.account_code];
    
    // If this account has a parent and the parent exists in our map
    if (account.parent_code && accountMap[account.parent_code]) {
      const parentNode = accountMap[account.parent_code];
      
      // Add this account as a child of its parent
      parentNode.children?.push(accountNode);
      
      // Set the level based on the parent's level
      accountNode.level = parentNode.level + 1;
    } else {
      // This is a root account (no parent or parent doesn't exist in our data)
      rootAccounts.push(accountNode);
    }
  }
  
  // Sort all children arrays by account_code numerically
  const sortChildrenRecursively = (acc: AccountHierarchy) => {
    if (acc.children && acc.children.length > 0) {
      acc.children.sort((a, b) => 
        a.account_code.localeCompare(b.account_code, undefined, { numeric: true })
      );
      acc.children.forEach(sortChildrenRecursively);
    }
  };
  
  // Sort the root accounts numerically
  const sortedRootAccounts = rootAccounts.sort((a, b) => 
    a.account_code.localeCompare(b.account_code, undefined, { numeric: true })
  );
  
  // Sort all children recursively
  sortedRootAccounts.forEach(sortChildrenRecursively);
  
  return sortedRootAccounts;
}

export function getAccountFullName(account: ChartOfAccount, accounts: ChartOfAccount[]): string {
  let fullName = account.account_name;
  let currentAccount = account;
  
  while (currentAccount.parent_code) {
    const parentAccount = accounts.find(a => a.account_code === currentAccount.parent_code);
    if (parentAccount) {
      fullName = `${parentAccount.account_name} > ${fullName}`;
      currentAccount = parentAccount;
    } else {
      break;
    }
  }
  
  return fullName;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}
