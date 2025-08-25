
import { parseCSV, validateChartOfAccountsCSV, convertCSVToChartOfAccounts } from '@/utils/csv';
import { ChartOfAccount } from '@/models/financial';
import { ColumnMapping, ImportStep } from '../types';

/**
 * Hook for handling data processing
 */
export const useDataProcessing = (
  csvData: string,
  columnMappings: ColumnMapping[],
  parsedData: Record<string, string>[],
  setParsedData: (data: Record<string, string>[]) => void,
  setErrors: (errors: string[]) => void,
  setCurrentStep: (step: ImportStep) => void,
  setIsValidating: (isValidating: boolean) => void,
  setPreviewAccounts: (accounts: ChartOfAccount[]) => void,
  setWarnings: (warnings: string[]) => void,
  existingAccounts: ChartOfAccount[]
) => {
  /**
   * Validate and parse CSV data
   */
  const validateAndParse = () => {
    if (!csvData.trim()) {
      setErrors(['Please upload a CSV file or enter CSV data']);
      return false;
    }
    
    setIsValidating(true);
    try {
      // Parse CSV data
      const data = parseCSV(csvData);
      setParsedData(data);
      
      // Check if all required mappings have been set
      const missingMappings = columnMappings
        .filter(m => m.required && !m.csvColumn)
        .map(m => m.accountField);
        
      if (missingMappings.length > 0) {
        setErrors([`Required columns not mapped: ${missingMappings.join(', ')}`]);
        setIsValidating(false);
        return false;
      }
      
      setCurrentStep('map');
      setIsValidating(false);
      return true;
    } catch (error) {
      setErrors([`Failed to parse CSV: ${error instanceof Error ? error.message : String(error)}`]);
      setIsValidating(false);
      return false;
    }
  };
  
  /**
   * Create data with mapped fields
   */
  const createMappedData = () => {
    // Create a new array with mapped fields
    return parsedData.map(row => {
      const newRow: Record<string, string> = {};
      
      columnMappings.forEach(mapping => {
        if (mapping.csvColumn && row[mapping.csvColumn] !== undefined) {
          newRow[mapping.accountField] = row[mapping.csvColumn];
        }
      });
      
      return newRow;
    });
  };
  
  /**
   * Handle preview of data
   */
  const handlePreview = () => {
    try {
      // Create data with the proper mappings
      const mappedData = createMappedData();
      
      // Validate the mapped data
      const validationErrors = validateChartOfAccountsCSV(mappedData);
      
      if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
      }
      
      // Convert to Account objects
      const accounts = convertCSVToChartOfAccounts(mappedData);
      setPreviewAccounts(accounts);
      
      // Check for duplicates with existing accounts
      const duplicates = accounts.filter(newAccount => 
        existingAccounts.some(existingAccount => existingAccount.account_code === newAccount.account_code)
      );
      
      if (duplicates.length > 0) {
        setWarnings([
          `Found ${duplicates.length} account(s) that already exist: ${duplicates.map(d => d.account_code).join(', ')}`
        ]);
      } else {
        setWarnings([]);
      }
      
      setCurrentStep('preview');
    } catch (error) {
      setErrors([`Error preparing preview: ${error instanceof Error ? error.message : String(error)}`]);
    }
  };

  return {
    validateAndParse,
    createMappedData,
    handlePreview
  };
};
