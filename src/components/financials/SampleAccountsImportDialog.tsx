
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, FileSpreadsheet } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import sampleChartOfAccounts from './utils/sampleChartOfAccounts';
import { ChartOfAccount } from '@/models/financial';

interface SampleAccountsImportDialogProps {
  open: boolean;
  onClose: () => void;
  onImport: (accounts: ChartOfAccount[]) => void;
  existingAccounts: ChartOfAccount[];
}

const SampleAccountsImportDialog = ({ 
  open, 
  onClose, 
  onImport,
  existingAccounts 
}: SampleAccountsImportDialogProps) => {
  const [isImporting, setIsImporting] = useState(false);
  
  const handleImport = async () => {
    try {
      setIsImporting(true);
      
      // Find duplicate account codes
      const existingCodes = new Set(existingAccounts.map(acc => acc.account_code));
      const newAccounts = sampleChartOfAccounts.filter(acc => !existingCodes.has(acc.account_code));
      
      // Import the accounts
      await onImport(newAccounts);
      
      toast({
        title: 'Sample accounts imported',
        description: `${newAccounts.length} accounts were successfully imported.`
      });
      
      onClose();
    } catch (error) {
      console.error('Failed to import sample accounts:', error);
      toast({
        title: 'Import failed',
        description: 'Failed to import sample accounts. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsImporting(false);
    }
  };
  
  // Calculate stats
  const totalSampleAccounts = sampleChartOfAccounts.length;
  const existingCodes = new Set(existingAccounts.map(acc => acc.account_code));
  const newAccountsCount = sampleChartOfAccounts.filter(acc => !existingCodes.has(acc.account_code)).length;
  const duplicateAccountsCount = totalSampleAccounts - newAccountsCount;
  
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Import Sample Chart of Accounts</DialogTitle>
          <DialogDescription>
            Import a pre-configured chart of accounts with common categories for community management.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <p>
            This will import a standard chart of accounts with the following structure:
          </p>
          
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="font-medium">Revenue accounts (40000-49999)</p>
              <ul className="list-disc pl-5">
                <li>Service Fees / Maintenance Dues</li>
                <li>Special Assessments</li>
                <li>Rental Income</li>
                <li>Late Fees & Penalties</li>
              </ul>
            </div>
            
            <div>
              <p className="font-medium">Expense accounts (50000-89999)</p>
              <ul className="list-disc pl-5">
                <li>Operating Expenses</li>
                <li>Maintenance & Repairs</li>
                <li>Special Projects</li>
                <li>Non-Operating Expenses</li>
              </ul>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="font-medium">Reserve accounts (90000-99999)</p>
              <ul className="list-disc pl-5">
                <li>Generator Replacement</li>
                <li>Elevator Overhaul</li>
                <li>Roof Repair</li>
                <li>Other Reserve Categories</li>
              </ul>
            </div>
            
            <div>
              <p className="font-medium">Asset accounts (10000-29999)</p>
              <ul className="list-disc pl-5">
                <li>Cash & Bank Accounts</li>
                <li>Refundable Deposits</li>
              </ul>
            </div>
          </div>
          
          {duplicateAccountsCount > 0 && (
            <Alert variant="default" className="bg-amber-50 border-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription>
                <span className="font-medium">{duplicateAccountsCount} out of {totalSampleAccounts} accounts</span> already exist in your system and will be skipped.
              </AlertDescription>
            </Alert>
          )}
          
          <p className="text-sm text-muted-foreground">
            {newAccountsCount > 0 
              ? `${newAccountsCount} new accounts will be imported.` 
              : "All sample accounts already exist in your system."}
          </p>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleImport} 
            disabled={isImporting || newAccountsCount === 0}
            className="bg-terracotta hover:bg-terracotta/90"
          >
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Import Sample Accounts
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SampleAccountsImportDialog;
