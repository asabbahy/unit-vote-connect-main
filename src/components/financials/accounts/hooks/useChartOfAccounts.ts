
import { useAccountsData } from './useAccountsData';
import { useAccountUIState } from './useAccountUIState';
import { useAccountForm } from './useAccountForm';
import { useAccountActions } from './useAccountActions';
import { ChartOfAccount } from '@/models/financial';

/**
 * Main hook that combines all chart of accounts functionality
 */
export const useChartOfAccounts = () => {
  const { 
    accounts, 
    hierarchicalAccounts, 
    showInactive, 
    setShowInactive, 
    isLoading,
    loadAccounts
  } = useAccountsData();

  const {
    showDialog,
    setShowDialog,
    showImportDialog,
    setShowImportDialog,
    showSampleImportDialog,
    setShowSampleImportDialog,
    expandedAccounts,
    isEditing,
    setIsEditing,
    toggleExpand,
    openEditDialog: openEditDialogUI,
    openCreateDialog: openCreateDialogUI
  } = useAccountUIState();

  const {
    formValues,
    setFormValues,
    resetForm,
    prepareFormForEdit
  } = useAccountForm();

  const {
    handleCreateAccount: handleCreateAccountAction,
    handleDeactivateAccount,
    handleImportAccounts
  } = useAccountActions(loadAccounts);

  // Combined actions
  const handleCreateAccount = async () => {
    const success = await handleCreateAccountAction(formValues, isEditing);
    if (success) {
      setShowDialog(false);
      resetForm();
    }
  };

  const openEditDialog = (account: ChartOfAccount) => {
    prepareFormForEdit(account);
    openEditDialogUI(account);
  };

  const openCreateDialog = () => {
    resetForm();
    openCreateDialogUI();
  };

  return {
    accounts,
    hierarchicalAccounts,
    showInactive,
    setShowInactive,
    isLoading,
    showDialog,
    setShowDialog,
    showImportDialog,
    setShowImportDialog,
    showSampleImportDialog,
    setShowSampleImportDialog,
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
    loadAccounts // Export the loadAccounts function
  };
};
