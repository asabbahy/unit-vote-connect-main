
import { useImportState } from './hooks/useImportState';
import { useColumnMapping } from './hooks/useColumnMapping';
import { useFileHandling } from './hooks/useFileHandling';
import { useDataProcessing } from './hooks/useDataProcessing';
import { ChartOfAccount } from '@/models/financial';
import { ImportStep } from './types';

/**
 * Main hook for the import accounts functionality
 * Combines all other hooks into a single interface
 */
export const useImportAccounts = (
  open: boolean,
  existingAccounts: ChartOfAccount[] = []
) => {
  // Get the state management
  const {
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
    setPreviewAccounts
  } = useImportState(open);

  // Get column mapping functionality
  const {
    parseCSVHeaders,
    handleColumnMappingChange
  } = useColumnMapping(setCsvHeaders, setColumnMappings, columnMappings);

  // Get file handling functionality
  const {
    handleFileUpload,
    handleTextAreaChange
  } = useFileHandling(setCsvData, setErrors, setWarnings, parseCSVHeaders);

  // Get data processing functionality
  const {
    validateAndParse,
    handlePreview
  } = useDataProcessing(
    csvData,
    columnMappings,
    parsedData,
    setParsedData,
    setErrors,
    // Convert the state setter to match the expected function signature
    (step: ImportStep) => setCurrentStep(step),
    setIsValidating,
    setPreviewAccounts,
    setWarnings,
    existingAccounts
  );

  // Return everything needed by the component
  return {
    csvData,
    parsedData,
    errors,
    warnings,
    isValidating,
    allowOverwrite,
    setAllowOverwrite,
    currentStep,
    setCurrentStep,
    csvHeaders,
    columnMappings,
    previewAccounts,
    handleFileUpload,
    handleTextAreaChange,
    handleColumnMappingChange,
    validateAndParse,
    handlePreview
  };
};
