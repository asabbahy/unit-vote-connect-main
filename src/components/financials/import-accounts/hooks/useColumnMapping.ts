
import { ColumnMapping } from '../types';

/**
 * Hook for handling column mapping functionality
 */
export const useColumnMapping = (
  setCsvHeaders: (headers: string[]) => void,
  setColumnMappings: (mappings: ColumnMapping[]) => void,
  columnMappings: ColumnMapping[]
) => {
  /**
   * Parse CSV headers from content
   */
  const parseCSVHeaders = (content: string) => {
    try {
      const lines = content.trim().split('\n');
      if (lines.length > 0) {
        const headers = lines[0].split(',').map(h => h.trim());
        setCsvHeaders(headers);
        
        autoMapColumns(headers);
      }
    } catch (e) {
      console.error('Failed to parse CSV headers:', e);
    }
  };
  
  /**
   * Automatically map columns based on header names
   */
  const autoMapColumns = (headers: string[]) => {
    const newMappings = [...columnMappings];
    
    headers.forEach(header => {
      const normalizedHeader = header.toLowerCase().replace(/[_\s-]/g, '');
      
      newMappings.forEach((mapping, index) => {
        const fieldName = mapping.accountField;
        const normalizedFieldName = fieldName.toLowerCase().replace(/[_\s-]/g, '');
        
        if (normalizedHeader.includes(normalizedFieldName) || 
            normalizedFieldName.includes(normalizedHeader)) {
          newMappings[index] = { ...mapping, csvColumn: header };
        }
      });
    });
    
    setColumnMappings(newMappings);
  };
  
  /**
   * Handle column mapping change
   */
  const handleColumnMappingChange = (index: number, csvColumn: string) => {
    const newMappings = [...columnMappings];
    newMappings[index] = { ...newMappings[index], csvColumn };
    setColumnMappings(newMappings);
  };

  return {
    parseCSVHeaders,
    autoMapColumns,
    handleColumnMappingChange
  };
};
