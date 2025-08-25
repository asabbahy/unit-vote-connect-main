
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

// Financial Components
import ChartOfAccountsManager from '../components/financials/ChartOfAccountsManager';
import GeneralLedgerManager from '../components/financials/generalLedger/GeneralLedgerManager';
import BudgetManager from '../components/financials/BudgetManager';
import FinancialReports from '../components/financials/FinancialReports';
import ReserveManager from '../components/financials/reserves/ReserveManager';
import ExpenseManager from '../components/financials/expenses/ExpenseManager';
import { BudgetTab } from '../components/settings/BudgetTab';
import { CurrencySettings } from '../components/settings/CurrencySettings';
import { PaymentsTab } from '../components/settings/PaymentsTab';

const FinancialManagement = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'chart-of-accounts';
  
  // Use the tab from URL on initial load and when it changes
  useEffect(() => {
    // If no tab is specified in the URL, update it to the default
    if (!searchParams.has('tab')) {
      setSearchParams({ tab: 'chart-of-accounts' });
    }
  }, [searchParams, setSearchParams]);

  const renderContent = () => {
    switch (activeTab) {
      case 'chart-of-accounts':
        return <ChartOfAccountsManager />;
      case 'ledger':
        return <GeneralLedgerManager />;
      case 'expenses':
        return <ExpenseManager />;
      case 'budget':
        return <BudgetManager />;
      case 'budget-planning':
        return <BudgetTab currentYear={new Date().getFullYear()} onSaveBudget={() => {}} />;
      case 'currency':
        return <CurrencySettings defaultCurrency="USD" onDefaultCurrencyChange={() => {}} />;
      case 'payments':
        return <PaymentsTab />;
      case 'reserves':
        return <ReserveManager />;
      case 'reports':
        return <FinancialReports />;
      default:
        return <ChartOfAccountsManager />;
    }
  };

  return (
    <div className="container max-w-full mx-auto p-0">
      <h1 className="text-3xl font-bold mb-1">Financial Management</h1>
      <p className="text-muted-foreground mb-6">
        Manage community finances, budgeting, and accounting operations
      </p>
      
      {renderContent()}
    </div>
  );
};

export default FinancialManagement;
