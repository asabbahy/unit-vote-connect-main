
import { ChartOfAccount, AccountCategory } from '@/models/financial';

// Helper function to map the categories from the image to our system categories
const mapCategory = (category: string): AccountCategory => {
  switch (category.toLowerCase()) {
    case 'income':
      return 'revenue';
    case 'operating expense':
      return 'expense';
    case 'maintenance':
      return 'expense';
    case 'capex':
      return 'expense';
    case 'non-operating':
      return 'expense';
    case 'reserve':
      return 'reserve';
    case 'asset':
      return 'asset';
    case 'equity':
      return 'equity';
    default:
      return 'expense';
  }
};

// Sample chart of accounts from the uploaded image
export const sampleChartOfAccounts: ChartOfAccount[] = [
  // Assets
  { account_code: '10000', account_name: 'Cash', category: 'asset', parent_code: null, is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '10100', account_name: 'Cash on Hand', category: 'asset', parent_code: '10000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '10200', account_name: 'Bank Account', category: 'asset', parent_code: '10000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '10300', account_name: 'Wallet Balance', category: 'asset', parent_code: '10000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '10400', account_name: 'Reserved Cash', category: 'asset', parent_code: '10000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '10500', account_name: 'Refundable Deposits', category: 'asset', parent_code: '10000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // Equity
  { account_code: '30000', account_name: 'Retained Surplus', category: 'equity', parent_code: null, is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '30100', account_name: 'Reserve Balance', category: 'equity', parent_code: '30000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // Income / Revenue accounts
  { account_code: '40000', account_name: 'Revenues', category: 'revenue', parent_code: null, is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '40100', account_name: 'Service Fees (Maintenance Dues)', category: 'revenue', parent_code: '40000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '40200', account_name: 'Special Assessments', category: 'revenue', parent_code: '40000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '40300', account_name: 'Rental Income (common areas)', category: 'revenue', parent_code: '40000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '40400', account_name: 'Late Fees & Penalties', category: 'revenue', parent_code: '40000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '40500', account_name: 'Donations or Grants', category: 'revenue', parent_code: '40000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '40600', account_name: 'Scrap Sales', category: 'revenue', parent_code: '40000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '40700', account_name: 'Energy Sales', category: 'revenue', parent_code: '40000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // Operating Expenses - Main expense category
  { account_code: '50000', account_name: 'Expenses', category: 'expense', parent_code: null, is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50100', account_name: 'Utilities (Water, Diesel, Electricity)', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50110', account_name: 'Water Supply', category: 'expense', parent_code: '50100', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50120', account_name: 'Diesel Refueling', category: 'expense', parent_code: '50100', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50130', account_name: 'Electricity', category: 'expense', parent_code: '50100', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50140', account_name: 'Communications', category: 'expense', parent_code: '50100', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50200', account_name: 'Housekeeping & Janitorial', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50300', account_name: 'Concierge/Security Salaries', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50400', account_name: 'Office/Stationery Supplies', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50500', account_name: 'Software Subscriptions', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50600', account_name: 'Insurance (Property/Liability)', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50610', account_name: 'All Property Insurance', category: 'expense', parent_code: '50600', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50620', account_name: 'Third Party Liability Insurance', category: 'expense', parent_code: '50600', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50700', account_name: 'Bank/Payment Processing Fees', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50800', account_name: 'Legal & Governance', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '50900', account_name: 'Municipal Fees', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '51000', account_name: 'Advisory & Consultants', category: 'expense', parent_code: '50000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // Maintenance Expenses - Now a top-level account
  { account_code: '60000', account_name: 'Maintenance & Repairs', category: 'expense', parent_code: null, is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '60100', account_name: 'General Repairs', category: 'expense', parent_code: '60000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '60200', account_name: 'Generator Servicing', category: 'expense', parent_code: '60000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '60300', account_name: 'HVAC Maintenance', category: 'expense', parent_code: '60000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '60400', account_name: 'Elevator Maintenance', category: 'expense', parent_code: '60000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '60500', account_name: 'Plumbing Repairs', category: 'expense', parent_code: '60000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '60600', account_name: 'Electrical Repairs', category: 'expense', parent_code: '60000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '60700', account_name: 'Pest Control', category: 'expense', parent_code: '60000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // Special Projects - Now a top-level account
  { account_code: '70000', account_name: 'Special Projects', category: 'expense', parent_code: null, is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '70100', account_name: 'Solar Panel Project', category: 'expense', parent_code: '70000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '70200', account_name: 'Building Façade Upgrade', category: 'expense', parent_code: '70000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // Non-Operating Expenses - Now a top-level account
  { account_code: '80000', account_name: 'Non-Operating Expenses', category: 'expense', parent_code: null, is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '81000', account_name: 'Litigation Expenses', category: 'expense', parent_code: '80000', is_reserve: false, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // Reserves
  { account_code: '90000', account_name: 'Reserves', category: 'reserve', parent_code: null, is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '90100', account_name: 'Reserve for Generator Replacement', category: 'reserve', parent_code: '90000', is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '90200', account_name: 'Reserve for Elevator Overhaul', category: 'reserve', parent_code: '90000', is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '90300', account_name: 'Reserve for Roof Repair', category: 'reserve', parent_code: '90000', is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '90400', account_name: 'Reserve for Basement Repair', category: 'reserve', parent_code: '90000', is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '90500', account_name: 'Reserve for Painting / Façade Refurbishment', category: 'reserve', parent_code: '90000', is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '90600', account_name: 'Reserve for Emergency Funds', category: 'reserve', parent_code: '90000', is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { account_code: '90700', account_name: 'Reserve for Water Pumps & Tanks', category: 'reserve', parent_code: '90000', is_reserve: true, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

export default sampleChartOfAccounts;
