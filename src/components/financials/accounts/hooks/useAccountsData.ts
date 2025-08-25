
import { useState, useEffect } from 'react';
import { ChartOfAccount, AccountHierarchy } from '@/models/financial';
import { 
  getChartOfAccounts,
  buildAccountHierarchy,
  sortAccountsByCode 
} from '@/services/financialService';
import { useToast } from '@/hooks/use-toast';

/**
 * Hook for managing chart of accounts data loading and filtering
 */
export const useAccountsData = () => {
  const [accounts, setAccounts] = useState<ChartOfAccount[]>([]);
  const [hierarchicalAccounts, setHierarchicalAccounts] = useState<AccountHierarchy[]>([]);
  const [showInactive, setShowInactive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  
  // Load accounts on component mount or when filters change
  useEffect(() => {
    loadAccounts();
  }, [showInactive]);
  
  // Update hierarchy whenever accounts change
  useEffect(() => {
    if (accounts.length > 0) {
      // Build hierarchy with sorted accounts
      const hierarchy = buildAccountHierarchy(sortAccountsByCode(accounts));
      setHierarchicalAccounts(hierarchy);
      
      // For debugging - log the hierarchy structure
      console.log('Built account hierarchy:', hierarchy);
    }
  }, [accounts]);
  
  const loadAccounts = async () => {
    try {
      setIsLoading(true);
      const accountsData = await getChartOfAccounts(!showInactive);
      
      // Sort accounts by account_code in ascending numeric order
      const sortedAccounts = sortAccountsByCode(accountsData);
      
      setAccounts(sortedAccounts);
    } catch (error) {
      console.error('Failed to load chart of accounts:', error);
      toast({
        title: 'Error',
        description: 'Failed to load chart of accounts',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    accounts,
    hierarchicalAccounts,
    showInactive,
    setShowInactive,
    isLoading,
    loadAccounts
  };
};
