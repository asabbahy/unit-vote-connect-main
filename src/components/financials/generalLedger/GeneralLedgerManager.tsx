import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useGeneralLedger } from './hooks/useGeneralLedger';
import { exportLedgerToCsv } from './utils/exportUtils';

// Import the components
import LedgerHeader from './LedgerHeader';
import LedgerFilters from './LedgerFilters';
import LedgerTable from './LedgerTable';
import LedgerEntryDialog from './dialog/LedgerEntryDialog';
import ExpenseLoggerPage from '../expenses/ExpenseLoggerPage';

const GeneralLedgerManager = () => {
  const {
    entries,
    accounts,
    units,
    vendors,
    isLoading,
    showDialog,
    setShowDialog,
    showExpenseLogger,
    setShowExpenseLogger,
    filters,
    formValues,
    setFormValues,
    handleCreateEntry,
    handleFilterChange,
    loadLedgerEntries
  } = useGeneralLedger();
  
  const handleExportToCsv = () => {
    exportLedgerToCsv(entries, accounts, units, vendors);
  };
  
  return (
    <>
      {showExpenseLogger ? (
        <ExpenseLoggerPage 
          accounts={accounts}
          units={units}
          vendors={vendors}
          onSuccess={() => {
            setShowExpenseLogger(false);
            loadLedgerEntries();
          }}
        />
      ) : (
        <Card className="w-full">
          <CardHeader>
            <LedgerHeader 
              onShowDialog={() => setShowDialog(true)}
              onShowExpenseLogger={() => setShowExpenseLogger(true)}
              onExport={handleExportToCsv}
            />
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <LedgerFilters 
              filters={filters}
              accounts={accounts}
              units={units}
              onFilterChange={handleFilterChange}
            />
            
            {/* Ledger Table */}
            <LedgerTable 
              entries={entries}
              accounts={accounts}
              units={units}
              vendors={vendors}
              isLoading={isLoading}
            />
            
            {/* New Entry Dialog */}
            <LedgerEntryDialog 
              isOpen={showDialog}
              onClose={() => setShowDialog(false)}
              formValues={formValues}
              setFormValues={setFormValues}
              accounts={accounts}
              units={units}
              vendors={vendors}
              onSave={handleCreateEntry}
            />
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default GeneralLedgerManager;
