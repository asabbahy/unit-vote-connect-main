import { format } from 'date-fns';
import { ChartOfAccount, PaymentMethod, Currency } from '../../../../models/financial';

/**
 * Find a matching account code based on expense category
 */
export const findMatchingAccountCode = (category: string, accounts: ChartOfAccount[]): string => {
  // Simple matching logic - can be enhanced
  const lowerCategory = category.toLowerCase();
  
  // Look for accounts with matching keywords
  for (const account of accounts) {
    if (account.account_name.toLowerCase().includes(lowerCategory)) {
      return account.account_code;
    }
  }
  
  // For Arabic receipts, try to map common utilities categories
  if (category.includes('كهرباء') || category.includes('الكهرباء')) {
    // Look for electricity or utility accounts
    for (const account of accounts) {
      if (account.account_name.toLowerCase().includes('utility') || 
          account.account_name.toLowerCase().includes('electric')) {
        return account.account_code;
      }
    }
  }
  
  // Default to empty if no match
  return '';
};

/**
 * Find a matching vendor ID based on vendor name
 */
export const findMatchingVendorId = (vendorName: string, vendors: any[]): string => {
  // Simple matching logic - can be enhanced
  if (!vendorName) return '';
  
  const lowerVendor = vendorName.toLowerCase();
  
  // Look for vendor with matching name
  for (const vendor of vendors) {
    if (vendor.name && vendor.name.toLowerCase().includes(lowerVendor)) {
      return vendor.id;
    }
  }
  
  // Try to match Arabic vendor names
  if (vendorName.includes('كهرباء') || vendorName.includes('لبنان')) {
    // Look for electricity or Lebanon electricity vendors
    for (const vendor of vendors) {
      if (vendor.name && 
          (vendor.name.toLowerCase().includes('electric') || 
           vendor.name.toLowerCase().includes('utility'))) {
        return vendor.id;
      }
    }
  }
  
  // Default to empty if no match
  return '';
};

/**
 * Map payment method string to PaymentMethod enum value
 */
export const mapPaymentMethod = (method: string | undefined): PaymentMethod | '' | 'no_method' => {
  if (!method) return '';
  
  const lowerMethod = method.toLowerCase();
  if (lowerMethod.includes('cash')) return 'cash';
  if (lowerMethod.includes('bank') || lowerMethod.includes('transfer')) return 'bank';
  if (lowerMethod.includes('online') || lowerMethod.includes('card')) return 'online';
  
  return 'no_method';
};

/**
 * Detect currency from OCR data
 */
export const detectCurrency = (ocrData: any): Currency => {
  // Look for currency symbols in the data
  const allText = JSON.stringify(ocrData).toLowerCase();
  
  if (allText.includes('€') || allText.includes('eur') || allText.includes('euro')) {
    return 'EUR';
  }
  
  if (allText.includes('ل.ل') || allText.includes('lbp') || allText.includes('lebanese') || 
      allText.includes('لبنان') || allText.includes('ليرة')) {
    return 'LBP';
  }
  
  // Default to USD
  return 'USD';
};

/**
 * Parse number from string that might include Arabic numerals or formatting
 */
export const parseAmount = (amountStr: string): string => {
  if (!amountStr) return '';
  
  // Remove any non-numeric characters except for decimal point
  // This will handle both Arabic and Latin numerals
  const cleanedAmount = amountStr.replace(/[^\d.,]/g, '')
    .replace(/,/g, '.') // Convert comma decimal separators to periods
    .replace(/\.(?=.*\.)/g, ''); // Keep only the last decimal point
  
  return cleanedAmount;
};

/**
 * Map OCR results to expense data structure
 */
export const mapOCRResultsToExpenseData = (ocrData: any, accounts: ChartOfAccount[], vendors: any[]) => {
  console.log('Mapping OCR results to expense data:', ocrData);
  
  // Handle different case formats that might come from the OCR service
  const date = ocrData.date || ocrData.Date || format(new Date(), 'yyyy-MM-dd');
  
  // Parse amount from various fields and formats
  let amount = '';
  if (ocrData.amount) {
    amount = parseAmount(ocrData.amount);
  } else if (ocrData['Total amount']) {
    amount = parseAmount(ocrData['Total amount']);
  } else if (ocrData.Amount) {
    amount = parseAmount(ocrData.Amount);
  } else if (ocrData['المبلغ'] || ocrData['قيمة'] || ocrData['المجموع']) {
    // Try Arabic field names for amount
    amount = parseAmount(ocrData['المبلغ'] || ocrData['قيمة'] || ocrData['المجموع']);
  }
  
  const vendor = ocrData.vendor || ocrData['Vendor/merchant name'] || ocrData.Vendor || '';
  const category = ocrData.category || ocrData.Category || 'Utilities'; // Default to Utilities for Arabic electricity bills
  const description = ocrData.description || ocrData.Description || 'Electricity bill'; // Default for electricity bills
  const reference = ocrData.reference || ocrData['Reference number'] || ocrData.Reference || '';
  const paymentMethod = ocrData.paymentMethod || ocrData['Payment method'] || ocrData.payment_method || '';
  
  // Detect currency from OCR data
  const currency = ocrData.currency || detectCurrency(ocrData);
  
  const mappedData = {
    date: date,
    account_code: findMatchingAccountCode(category, accounts),
    description: description,
    amount: amount,
    currency: currency,
    unit_id: '',
    vendor_id: findMatchingVendorId(vendor, vendors),
    reference_id: reference,
    payment_method: mapPaymentMethod(paymentMethod),
    notes: `Receipt processed on ${format(new Date(), 'PPP')}`,
  };
  
  console.log('Mapped expense data:', mappedData);
  return mappedData;
};
