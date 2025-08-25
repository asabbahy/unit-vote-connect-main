
/**
 * Utilities for converting CSV data to Chart of Accounts
 */
import { ChartOfAccount } from '../../models/financial';
import { getBooleanValue, CATEGORY_MAPPING } from './validators';

/**
 * Convert CSV data to Chart of Account objects
 */
export const convertCSVToChartOfAccounts = (data: Record<string, string>[]): ChartOfAccount[] => {
  return data.map(row => {
    // Map category to valid system category
    const rawCategory = row.category?.toLowerCase() || 'expense';
    const category = CATEGORY_MAPPING[rawCategory] || rawCategory;
    
    return {
      account_code: row.account_code,
      account_name: row.account_name,
      category: category as any, // The validator already checked this is a valid category
      parent_code: row.parent_code || null,
      is_reserve: getBooleanValue(row.is_reserve, false),
      is_active: getBooleanValue(row.is_active, true),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  });
};
