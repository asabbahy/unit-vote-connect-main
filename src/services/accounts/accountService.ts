import { ChartOfAccount, AccountHierarchy } from '../../models/financial';
import { sortAccountsByCode } from '../utils/financialUtils';

// Mock data for development until tables are created
const mockChartOfAccounts: ChartOfAccount[] = [
  // Assets
  {
    account_code: '10000',
    account_name: 'Current Assets',
    category: 'asset',
    parent_code: null,
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10100',
    account_name: 'Cash & Cash Equivalents',
    category: 'asset',
    parent_code: '10000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10110',
    account_name: 'Cash on Hand',
    category: 'asset',
    parent_code: '10100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10120',
    account_name: 'Petty Cash',
    category: 'asset',
    parent_code: '10100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10130',
    account_name: 'USD Bank Account',
    category: 'asset',
    parent_code: '10100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10140',
    account_name: 'LBP Bank Account',
    category: 'asset',
    parent_code: '10100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10150',
    account_name: 'USD Wallet',
    category: 'asset',
    parent_code: '10100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10200',
    account_name: 'Reserved Cash',
    category: 'asset',
    parent_code: '10000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10210',
    account_name: 'USD Bank Account',
    category: 'asset',
    parent_code: '10200',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10220',
    account_name: 'USD Wallet',
    category: 'asset',
    parent_code: '10200',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '10300',
    account_name: 'Refundable Deposits',
    category: 'asset',
    parent_code: '10000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  
  // Equity
  {
    account_code: '30000',
    account_name: 'Equity',
    category: 'equity',
    parent_code: null,
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30100',
    account_name: 'Retained Surplus',
    category: 'equity',
    parent_code: '30000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30200',
    account_name: 'Reserves Balance',
    category: 'reserve',
    parent_code: '30000',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30210',
    account_name: 'Reserve for Generator Replacement',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30220',
    account_name: 'Reserve for Elevator Overhaul',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30230',
    account_name: 'Reserve for Roof Repair',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30240',
    account_name: 'Reserve for Basement Repair',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30250',
    account_name: 'Reserve for Building Exterior',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30260',
    account_name: 'Reserve for Painting',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30270',
    account_name: 'Facade Refurbishment',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30280',
    account_name: 'Reserve for Emergency Funds',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '30290',
    account_name: 'Reserve for Water Pumps & Tanks Overhaul',
    category: 'reserve',
    parent_code: '30200',
    is_reserve: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },

  // Revenue
  {
    account_code: '40000',
    account_name: 'Revenues',
    category: 'revenue',
    parent_code: null,
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '40100',
    account_name: 'Service Fees (Maintenance Dues)',
    category: 'revenue',
    parent_code: '40000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '40200',
    account_name: 'Special Assessments',
    category: 'revenue',
    parent_code: '40000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '40300',
    account_name: 'Rental Income (common areas)',
    category: 'revenue',
    parent_code: '40000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '40400',
    account_name: 'Late Fees & Penalties',
    category: 'revenue',
    parent_code: '40000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '40500',
    account_name: 'Donations or Grants',
    category: 'revenue',
    parent_code: '40000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '40600',
    account_name: 'Scrap Sales',
    category: 'revenue',
    parent_code: '40000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '40700',
    account_name: 'Energy Sales',
    category: 'revenue',
    parent_code: '40000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },

  // Expenses
  {
    account_code: '50000',
    account_name: 'Expenses',
    category: 'expense',
    parent_code: null,
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50100',
    account_name: 'Utilities (Water, Diesel, Electricity)',
    category: 'expense',
    parent_code: '50000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50110',
    account_name: 'Water Supply',
    category: 'expense',
    parent_code: '50100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50120',
    account_name: 'Diesel Refueling',
    category: 'expense',
    parent_code: '50100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50130',
    account_name: 'Electricity',
    category: 'expense',
    parent_code: '50100',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50200',
    account_name: 'Communications',
    category: 'expense',
    parent_code: '50000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50210',
    account_name: 'Internet Subscription',
    category: 'expense',
    parent_code: '50200',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50220',
    account_name: 'Telephone',
    category: 'expense',
    parent_code: '50200',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50230',
    account_name: 'Intercom',
    category: 'expense',
    parent_code: '50200',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50240',
    account_name: 'IOT 4G subscriptions',
    category: 'expense',
    parent_code: '50200',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50300',
    account_name: 'Housekeeping & Janitorial',
    category: 'expense',
    parent_code: '50000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50400',
    account_name: 'Salaries',
    category: 'expense',
    parent_code: '50000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50410',
    account_name: 'Concierge',
    category: 'expense',
    parent_code: '50400',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50420',
    account_name: 'Security',
    category: 'expense',
    parent_code: '50400',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50430',
    account_name: 'Buttler',
    category: 'expense',
    parent_code: '50400',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50440',
    account_name: 'Valet',
    category: 'expense',
    parent_code: '50400',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50450',
    account_name: 'Janitor',
    category: 'expense',
    parent_code: '50400',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50460',
    account_name: 'Gardener',
    category: 'expense',
    parent_code: '50400',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    account_code: '50500',
    account_name: 'Office/Stationery Supplies',
    category: 'expense',
    parent_code: '50000',
    is_reserve: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

// List of protected account codes that should not be deleted or deactivated
const PROTECTED_ACCOUNT_CODES = ['10000', '30000', '40000', '50000', '60000', '70000', '80000'];

/**
 * Check if an account is protected (main accounts that shouldn't be deleted)
 */
function isProtectedAccount(accountCode: string): boolean {
  return PROTECTED_ACCOUNT_CODES.includes(accountCode);
}

// Chart of Accounts
export async function getChartOfAccounts(activeOnly = true): Promise<ChartOfAccount[]> {
  // Simulated for now - will be replaced with actual Supabase queries
  if (activeOnly) {
    return mockChartOfAccounts.filter(account => account.is_active);
  }
  return mockChartOfAccounts;
}

export async function getAccountById(accountCode: string): Promise<ChartOfAccount | null> {
  const account = mockChartOfAccounts.find(a => a.account_code === accountCode);
  return account || null;
}

export async function createAccount(account: Partial<ChartOfAccount>): Promise<ChartOfAccount> {
  const newAccount: ChartOfAccount = {
    account_code: account.account_code || '',
    account_name: account.account_name || '',
    category: account.category || 'asset',
    parent_code: account.parent_code || null,
    is_reserve: account.is_reserve || false,
    is_active: account.is_active !== undefined ? account.is_active : true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  // First check if account already exists
  const existingIndex = mockChartOfAccounts.findIndex(a => a.account_code === newAccount.account_code);
  if (existingIndex !== -1) {
    mockChartOfAccounts[existingIndex] = {
      ...mockChartOfAccounts[existingIndex],
      ...newAccount,
      updated_at: new Date().toISOString()
    };
    return mockChartOfAccounts[existingIndex];
  }
  
  // Otherwise add new account
  mockChartOfAccounts.push(newAccount);
  return newAccount;
}

export async function updateAccount(accountCode: string, updates: Partial<ChartOfAccount>): Promise<ChartOfAccount> {
  const accountIndex = mockChartOfAccounts.findIndex(a => a.account_code === accountCode);
  if (accountIndex === -1) {
    throw new Error('Account not found');
  }
  
  // Protect main accounts from being deactivated
  if (isProtectedAccount(accountCode) && updates.is_active === false) {
    throw new Error('Protected accounts cannot be deactivated');
  }
  
  mockChartOfAccounts[accountIndex] = {
    ...mockChartOfAccounts[accountIndex],
    ...updates,
    updated_at: new Date().toISOString()
  };
  
  return mockChartOfAccounts[accountIndex];
}

export async function deactivateAccount(accountCode: string): Promise<boolean> {
  const accountIndex = mockChartOfAccounts.findIndex(a => a.account_code === accountCode);
  if (accountIndex === -1) {
    throw new Error('Account not found');
  }
  
  // Prevent deactivation of protected accounts
  if (isProtectedAccount(accountCode)) {
    throw new Error('Protected accounts cannot be deactivated');
  }
  
  // Check if account has active children
  const hasActiveChildren = mockChartOfAccounts.some(
    a => a.parent_code === accountCode && a.is_active
  );
  
  if (hasActiveChildren) {
    throw new Error('Cannot deactivate account with active child accounts');
  }
  
  mockChartOfAccounts[accountIndex].is_active = false;
  mockChartOfAccounts[accountIndex].updated_at = new Date().toISOString();
  
  return true;
}

/**
 * Import multiple accounts at once
 * If an account with the same code already exists, it will be updated if overwrite is true
 * or skipped if overwrite is false
 */
export async function importAccounts(accounts: ChartOfAccount[], overwrite = false): Promise<{count: number, updated: number, added: number, skipped: number}> {
  let updatedCount = 0;
  let addedCount = 0;
  let skippedCount = 0;
  
  // Create a map of existing accounts for quick lookup
  const existingAccountsMap = mockChartOfAccounts.reduce((map, account) => {
    map[account.account_code] = account;
    return map;
  }, {} as Record<string, ChartOfAccount>);
  
  // First pass: ensure parent accounts exist before importing children
  const sortedAccounts = [...accounts].sort((a, b) => 
    a.account_code.localeCompare(b.account_code, undefined, { numeric: true })
  );
  
  // Process accounts to import
  for (const account of sortedAccounts) {
    const exists = existingAccountsMap[account.account_code] !== undefined;
    
    // Skip protected accounts from being overwritten with inactive status
    if (isProtectedAccount(account.account_code) && !account.is_active) {
      console.log(`Skipping protected account ${account.account_code} - cannot be deactivated`);
      skippedCount++;
      continue;
    }
    
    if (exists) {
      if (overwrite) {
        // Don't update parent_code for main accounts to maintain hierarchy
        if (isProtectedAccount(account.account_code)) {
          // Update other fields but preserve parent_code
          const accountIndex = mockChartOfAccounts.findIndex(a => a.account_code === account.account_code);
          const existingParentCode = mockChartOfAccounts[accountIndex].parent_code;
          
          mockChartOfAccounts[accountIndex] = {
            ...mockChartOfAccounts[accountIndex],
            ...account,
            parent_code: existingParentCode, // Preserve existing parent code
            is_active: true, // Always keep protected accounts active
            updated_at: new Date().toISOString()
          };
        } else {
          // Update existing account
          const accountIndex = mockChartOfAccounts.findIndex(a => a.account_code === account.account_code);
          mockChartOfAccounts[accountIndex] = {
            ...mockChartOfAccounts[accountIndex],
            ...account,
            updated_at: new Date().toISOString()
          };
        }
        updatedCount++;
      } else {
        // Skip this account
        skippedCount++;
      }
    } else {
      // Add new account
      mockChartOfAccounts.push({
        ...account,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      addedCount++;
    }
  }
  
  console.log(`Import completed: Added ${addedCount}, Updated ${updatedCount}, Skipped ${skippedCount}`);
  
  return { 
    count: accounts.length,
    updated: updatedCount,
    added: addedCount,
    skipped: skippedCount
  };
}
