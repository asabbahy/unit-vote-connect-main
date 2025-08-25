
import { LedgerEntryFormValues } from '../hooks/useGeneralLedger';

/**
 * Validates if a ledger entry form has the required fields filled
 * @param formValues The form values to validate
 * @returns Boolean indicating if the form is valid
 */
export const isLedgerFormValid = (formValues: LedgerEntryFormValues): boolean => {
  return Boolean(
    formValues.date && 
    formValues.account_code && 
    formValues.description && 
    (formValues.debit || formValues.credit)
  );
};
