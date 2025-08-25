
/**
 * CSV validation utilities
 */

/**
 * Map of common accounting categories to system categories
 */
export const CATEGORY_MAPPING: Record<string, string> = {
  // Standard categories (pass-through)
  'asset': 'asset',
  'liability': 'liability',
  'revenue': 'revenue',
  'expense': 'expense',
  'reserve': 'reserve',
  'equity': 'equity',
  
  // Common variations of revenue
  'income': 'revenue',
  'revenues': 'revenue',
  'sales': 'revenue',
  'fees': 'revenue',
  
  // Common variations of expense
  'expenses': 'expense',
  'operating expense': 'expense',
  'operating expenses': 'expense',
  'maintenance': 'expense',
  'capex': 'expense',
  'capital expense': 'expense',
  'capital expenditure': 'expense',
  'non-operating': 'expense',
  'administrative': 'expense',
  'administrative expense': 'expense',
  'admin': 'expense',
  'overhead': 'expense'
};

/**
 * Validate imported Chart of Account data
 * @param data The parsed CSV data
 */
export const validateChartOfAccountsCSV = (data: Record<string, string>[]) => {
  const requiredFields = ['account_code', 'account_name', 'category'];
  const errors: string[] = [];
  const validCategories = ['asset', 'liability', 'revenue', 'expense', 'reserve', 'equity'];
  
  // Check for empty dataset
  if (data.length === 0) {
    errors.push('CSV contains no data rows');
    return errors;
  }
  
  data.forEach((row, index) => {
    // Check required fields
    for (const field of requiredFields) {
      if (!row[field]) {
        errors.push(`Row ${index + 1}: Missing required field '${field}'`);
      }
    }
    
    // Validate account_code format
    if (row.account_code && !/^\d+$/.test(row.account_code)) {
      errors.push(`Row ${index + 1}: Account code '${row.account_code}' must contain only digits`);
    }
    
    // Validate category - after applying mapping
    if (row.category) {
      const normalizedCategory = row.category.toLowerCase();
      const mappedCategory = CATEGORY_MAPPING[normalizedCategory];
      
      if (!mappedCategory && !validCategories.includes(normalizedCategory)) {
        errors.push(`Row ${index + 1}: Invalid category '${row.category}'. Must be one of: ${validCategories.join(', ')}`);
      }
    }
    
    // Validate boolean fields
    if (row.is_reserve && !['true', 'false', '0', '1', 'yes', 'no'].includes(row.is_reserve.toLowerCase())) {
      errors.push(`Row ${index + 1}: Invalid value for is_reserve. Must be true/false, yes/no, or 0/1`);
    }
    
    if (row.is_active && !['true', 'false', '0', '1', 'yes', 'no'].includes(row.is_active.toLowerCase())) {
      errors.push(`Row ${index + 1}: Invalid value for is_active. Must be true/false, yes/no, or 0/1`);
    }
    
    // Check for circular parent references
    if (row.parent_code && row.parent_code === row.account_code) {
      errors.push(`Row ${index + 1}: Account cannot be its own parent (${row.account_code})`);
    }
  });
  
  // Check for duplicate account codes
  const accountCodes = new Set<string>();
  const duplicates = new Set<string>();
  
  data.forEach(row => {
    if (row.account_code) {
      if (accountCodes.has(row.account_code)) {
        duplicates.add(row.account_code);
      } else {
        accountCodes.add(row.account_code);
      }
    }
  });
  
  if (duplicates.size > 0) {
    errors.push(`Duplicate account codes found: ${Array.from(duplicates).join(', ')}`);
  }
  
  return errors;
};

/**
 * Parse a string representation of a boolean value
 */
export const getBooleanValue = (value: string | undefined, defaultValue: boolean): boolean => {
  if (!value) return defaultValue;
  
  value = value.trim().toLowerCase();
  return ['true', '1', 'yes', 'y'].includes(value);
};
