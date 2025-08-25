
import { useState } from 'react';

/**
 * Hook for managing UI state for the Chart of Accounts manager
 */
export const useAccountUIState = () => {
  const [showDialog, setShowDialog] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showSampleImportDialog, setShowSampleImportDialog] = useState(false);
  const [expandedAccounts, setExpandedAccounts] = useState<Set<string>>(new Set());
  const [isEditing, setIsEditing] = useState(false);
  
  const toggleExpand = (accountCode: string) => {
    const newExpanded = new Set(expandedAccounts);
    if (newExpanded.has(accountCode)) {
      newExpanded.delete(accountCode);
    } else {
      newExpanded.add(accountCode);
    }
    setExpandedAccounts(newExpanded);
  };
  
  const openEditDialog = (account: any) => {
    setIsEditing(true);
    setShowDialog(true);
    return account;
  };
  
  const openCreateDialog = () => {
    setIsEditing(false);
    setShowDialog(true);
  };
  
  return {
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
    openEditDialog,
    openCreateDialog
  };
};
