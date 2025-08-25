
import { useState, useEffect } from 'react';
import { ImportStep, ColumnMapping, DEFAULT_MAPPINGS } from '../types';
import { ChartOfAccount } from '@/models/financial';

/**
 * Hook for managing the state of the import process
 */
export const useImportState = (open: boolean) => {
  const [csvData, setCsvData] = useState('');
  const [parsedData, setParsedData] = useState<Record<string, string>[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [isValidating, setIsValidating] = useState(false);
  const [allowOverwrite, setAllowOverwrite] = useState(false);
  const [currentStep, setCurrentStep] = useState<ImportStep>('upload');
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [columnMappings, setColumnMappings] = useState<ColumnMapping[]>([...DEFAULT_MAPPINGS]);
  const [previewAccounts, setPreviewAccounts] = useState<ChartOfAccount[]>([]);
  
  // Reset everything when dialog opens/closes
  useEffect(() => {
    if (open) {
      resetState();
    }
  }, [open]);

  const resetState = () => {
    setCsvData('');
    setParsedData([]);
    setErrors([]);
    setWarnings([]);
    setCurrentStep('upload');
    setCsvHeaders([]);
    setColumnMappings([...DEFAULT_MAPPINGS]);
    setPreviewAccounts([]);
  };

  return {
    csvData,
    setCsvData,
    parsedData,
    setParsedData,
    errors,
    setErrors,
    warnings,
    setWarnings,
    isValidating,
    setIsValidating,
    allowOverwrite,
    setAllowOverwrite,
    currentStep,
    setCurrentStep,
    csvHeaders,
    setCsvHeaders,
    columnMappings,
    setColumnMappings,
    previewAccounts,
    setPreviewAccounts,
    resetState
  };
};
