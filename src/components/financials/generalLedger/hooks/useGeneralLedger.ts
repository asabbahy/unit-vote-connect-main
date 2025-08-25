
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { GeneralLedgerEntry, ChartOfAccount, PaymentMethod } from '../../../../models/financial';
import { getLedgerEntries, createLedgerEntry, getChartOfAccounts } from '../../../../services/financialService';
import { useToast } from '@/hooks/use-toast';
import { useCommunity } from '@/context/CommunityContext';

export interface LedgerEntryFormValues {
  date: string;
  account_code: string;
  description: string;
  debit: string;
  credit: string;
  unit_id: string;
  vendor_id: string;
  reference_id: string;
  payment_method: PaymentMethod | '' | 'no_method';
  notes: string;
}

export function useGeneralLedger() {
  const [entries, setEntries] = useState<GeneralLedgerEntry[]>([]);
  const [accounts, setAccounts] = useState<ChartOfAccount[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [showExpenseLogger, setShowExpenseLogger] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { units, vendors } = useCommunity();
  const { toast } = useToast();
  
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    accountCode: '',
    unitId: ''
  });
  
  const [formValues, setFormValues] = useState<LedgerEntryFormValues>({
    date: format(new Date(), 'yyyy-MM-dd'),
    account_code: '',
    description: '',
    debit: '',
    credit: '',
    unit_id: '',
    vendor_id: '',
    reference_id: '',
    payment_method: '',
    notes: ''
  });
  
  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);
  
  // Load ledger entries when filters change
  useEffect(() => {
    loadLedgerEntries();
  }, [filters]);
  
  const loadData = async () => {
    try {
      setIsLoading(true);
      await Promise.all([loadLedgerEntries(), loadAccounts()]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const loadLedgerEntries = async () => {
    try {
      const { startDate, endDate, accountCode, unitId } = filters;
      const entriesData = await getLedgerEntries(startDate, endDate, accountCode, unitId);
      setEntries(entriesData);
    } catch (error) {
      console.error('Failed to load ledger entries:', error);
      toast({
        title: 'Error',
        description: 'Failed to load ledger entries',
        variant: 'destructive'
      });
    }
  };
  
  const loadAccounts = async () => {
    try {
      const accountsData = await getChartOfAccounts(true);
      setAccounts(accountsData);
    } catch (error) {
      console.error('Failed to load accounts:', error);
      toast({
        title: 'Error',
        description: 'Failed to load accounts',
        variant: 'destructive'
      });
    }
  };
  
  const handleCreateEntry = async () => {
    try {
      const debitValue = formValues.debit ? parseFloat(formValues.debit) : 0;
      const creditValue = formValues.credit ? parseFloat(formValues.credit) : 0;
      
      const newEntry: Partial<GeneralLedgerEntry> = {
        date: formValues.date,
        account_code: formValues.account_code,
        description: formValues.description,
        debit: debitValue,
        credit: creditValue,
        unit_id: formValues.unit_id !== 'none' ? formValues.unit_id || undefined : undefined,
        vendor_id: formValues.vendor_id !== 'none' ? formValues.vendor_id || undefined : undefined,
        reference_id: formValues.reference_id || undefined,
        payment_method: formValues.payment_method !== 'no_method' ? formValues.payment_method as PaymentMethod || undefined : undefined,
        notes: formValues.notes || undefined
      };
      
      await createLedgerEntry(newEntry);
      toast({
        title: 'Entry Created',
        description: 'Ledger entry has been recorded successfully.'
      });
      
      setShowDialog(false);
      loadLedgerEntries();
      resetForm();
    } catch (error) {
      console.error('Failed to create ledger entry:', error);
      toast({
        title: 'Error',
        description: 'Failed to create ledger entry',
        variant: 'destructive'
      });
    }
  };
  
  const resetForm = () => {
    setFormValues({
      date: format(new Date(), 'yyyy-MM-dd'),
      account_code: '',
      description: '',
      debit: '',
      credit: '',
      unit_id: '',
      vendor_id: '',
      reference_id: '',
      payment_method: '',
      notes: ''
    });
  };
  
  const handleFilterChange = (name: string, value: string) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  return {
    entries,
    accounts,
    units,
    vendors,
    isLoading,
    showDialog,
    setShowDialog,
    showExpenseLogger,
    setShowExpenseLogger,
    filters,
    formValues,
    setFormValues,
    handleCreateEntry,
    handleFilterChange,
    loadLedgerEntries
  };
}
