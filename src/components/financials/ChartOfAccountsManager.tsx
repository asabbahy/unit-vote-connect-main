import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useChartOfAccounts } from './accounts/hooks/useChartOfAccounts';
import AccountsHeader from './accounts/AccountsHeader';
import AccountsContent from './accounts/AccountsContent';
import AccountDialog from './accounts/AccountDialog';
import { ImportAccountsDialog } from './import-accounts';
import { convertToCSV, downloadCSV } from '@/utils/csv';
import { useToast } from '@/hooks/use-toast';
const ChartOfAccountsManager: React.FC = () => {
  // Use our refactored hook
  const {
    accounts,
    hierarchicalAccounts,
    showInactive,
    setShowInactive,
    isLoading,
    showDialog,
    setShowDialog,
    showImportDialog,
    setShowImportDialog,
    expandedAccounts,
    formValues,
    setFormValues,
    isEditing,
    toggleExpand,
    handleCreateAccount,
    handleDeactivateAccount,
    handleImportAccounts,
    openEditDialog,
    openCreateDialog,
    loadAccounts
  } = useChartOfAccounts();
  const {
    toast
  } = useToast();
  const handleExportAccounts = () => {
    try {
      // Prepare accounts for export, filtering out internal fields if needed
      const exportData = accounts.map(account => ({
        account_code: account.account_code,
        account_name: account.account_name,
        category: account.category,
        parent_code: account.parent_code || '',
        is_reserve: account.is_reserve,
        is_active: account.is_active
      }));

      // Convert to CSV and download
      const csvData = convertToCSV(exportData);
      downloadCSV(csvData, 'chart-of-accounts.csv');
      toast({
        title: 'Export Successful',
        description: `${exportData.length} accounts exported to CSV successfully`
      });
    } catch (error) {
      console.error('Failed to export accounts:', error);
      toast({
        title: 'Export Failed',
        description: error instanceof Error ? error.message : 'Failed to export accounts to CSV',
        variant: 'destructive'
      });
    }
  };
  const handleImport = async (accounts: any[], overwrite = false) => {
    try {
      await handleImportAccounts(accounts, overwrite);
      // Show success message
      toast({
        title: 'Import Successful',
        description: `${accounts.length} accounts imported successfully`
      });
      // Explicitly refresh accounts data
      loadAccounts();
    } catch (error) {
      console.error('Import failed:', error);
      toast({
        title: 'Import Failed',
        description: error instanceof Error ? error.message : 'Failed to import accounts',
        variant: 'destructive'
      });
    }
  };
  return <Card className="w-full px-[10px] py-[10px]">
      <CardHeader className="flex flex-row items-center justify-between">
        <AccountsHeader showInactive={showInactive} setShowInactive={setShowInactive} onOpenCreateDialog={openCreateDialog} onOpenImportDialog={() => setShowImportDialog(true)} onExportAccounts={handleExportAccounts} />
      </CardHeader>
      <CardContent>
        <AccountsContent isLoading={isLoading} hierarchicalAccounts={hierarchicalAccounts} expandedAccounts={expandedAccounts} onToggleExpand={toggleExpand} onEditAccount={openEditDialog} onDeactivateAccount={handleDeactivateAccount} />
        
        <AccountDialog isOpen={showDialog} onClose={() => setShowDialog(false)} formValues={formValues} setFormValues={setFormValues} isEditing={isEditing} accounts={accounts} onSave={handleCreateAccount} />
        
        <ImportAccountsDialog open={showImportDialog} onClose={() => setShowImportDialog(false)} onImport={handleImport} existingAccounts={accounts} />
      </CardContent>
    </Card>;
};
export default ChartOfAccountsManager;