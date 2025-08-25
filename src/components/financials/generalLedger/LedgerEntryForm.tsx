
import React from 'react';
import { PaymentMethod } from '../../../models/financial';

// Import the new component files
import BasicInfoFields from './form/BasicInfoFields';
import AmountFields from './form/AmountFields';
import EntityFields from './form/EntityFields';
import ReferenceFields from './form/ReferenceFields';

interface LedgerEntryFormProps {
  formValues: {
    date: string;
    account_code: string;
    description: string;
    debit: string;
    credit: string;
    unit_id: string;
    vendor_id: string;
    reference_id: string;
    payment_method: PaymentMethod | '' | 'no_method';
    notes: string;
  };
  accounts: any[];
  units: any[];
  vendors: any[];
  setFormValues: (values: any) => void;
}

const LedgerEntryForm: React.FC<LedgerEntryFormProps> = ({
  formValues,
  accounts,
  units,
  vendors,
  setFormValues
}) => {
  // Handler for basic field changes
  const handleFieldChange = (name: string, value: string) => {
    setFormValues({ ...formValues, [name]: value });
  };

  // Handler for amount fields that need to clear the opposite field
  const handleAmountChange = (name: string, value: string, clearOpposite: boolean = false) => {
    if (clearOpposite) {
      if (name === 'debit') {
        setFormValues({ ...formValues, debit: value, credit: '' });
      } else if (name === 'credit') {
        setFormValues({ ...formValues, credit: value, debit: '' });
      }
    } else {
      handleFieldChange(name, value);
    }
  };

  return (
    <div className="grid gap-4 py-4">
      <BasicInfoFields 
        date={formValues.date}
        account_code={formValues.account_code}
        description={formValues.description}
        accounts={accounts}
        onChange={handleFieldChange}
      />
      
      <AmountFields 
        debit={formValues.debit}
        credit={formValues.credit}
        onChange={handleAmountChange}
      />
      
      <EntityFields 
        unit_id={formValues.unit_id}
        vendor_id={formValues.vendor_id}
        units={units}
        vendors={vendors}
        onChange={handleFieldChange}
      />
      
      <ReferenceFields 
        reference_id={formValues.reference_id}
        payment_method={formValues.payment_method}
        notes={formValues.notes}
        onChange={handleFieldChange}
      />
    </div>
  );
};

export default LedgerEntryForm;
