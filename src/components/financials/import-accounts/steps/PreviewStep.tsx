
import React from 'react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Check, Shield } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ChartOfAccount } from '@/models/financial';
import { Badge } from '@/components/ui/badge';

interface PreviewStepProps {
  previewAccounts: ChartOfAccount[];
  warnings: string[];
  allowOverwrite: boolean;
  setAllowOverwrite: (value: boolean) => void;
  onBack: () => void;
  onImport: () => void;
}

// List of protected account codes that should not be deleted or deactivated
const PROTECTED_ACCOUNT_CODES = ['10000', '30000', '40000', '50000', '60000', '70000', '80000'];

const PreviewStep: React.FC<PreviewStepProps> = ({
  previewAccounts,
  warnings,
  allowOverwrite,
  setAllowOverwrite,
  onBack,
  onImport
}) => {
  const hasDuplicates = warnings.some(w => w.includes('already exist'));

  return (
    <div className="grid gap-4 py-4">
      <h3 className="text-lg font-medium">Preview Data</h3>
      <p className="text-sm text-muted-foreground">
        Review the accounts before importing. Make sure all data is correct.
      </p>
      
      {hasDuplicates && (
        <div className="flex items-center space-x-2 p-3 bg-amber-50 border border-amber-200 rounded-md">
          <Switch 
            id="overwrite" 
            checked={allowOverwrite} 
            onCheckedChange={setAllowOverwrite}
          />
          <div>
            <Label htmlFor="overwrite" className="font-medium text-amber-800">Allow overwriting of existing accounts</Label>
            <p className="text-xs text-amber-700 mt-1">
              {allowOverwrite 
                ? "Existing accounts will be updated with new information" 
                : "Existing accounts will be skipped during import (only new accounts will be added)"}
            </p>
          </div>
        </div>
      )}
      
      <div className="border rounded-md p-2 max-h-64 overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Parent</TableHead>
              <TableHead>Reserve?</TableHead>
              <TableHead>Active?</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewAccounts.map((account, index) => (
              <TableRow key={index} className={!account.is_active ? "opacity-60" : ""}>
                <TableCell>{account.account_code}</TableCell>
                <TableCell>{account.account_name}</TableCell>
                <TableCell>{account.category}</TableCell>
                <TableCell>{account.parent_code || "-"}</TableCell>
                <TableCell>{account.is_reserve ? "Yes" : "No"}</TableCell>
                <TableCell>{account.is_active ? "Yes" : "No"}</TableCell>
                <TableCell>
                  {PROTECTED_ACCOUNT_CODES.includes(account.account_code) && (
                    <Badge variant="outline" className="flex items-center gap-1 bg-blue-50 text-blue-700 border-blue-200">
                      <Shield className="h-3 w-3" /> Protected
                    </Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {previewAccounts.length === 0 && (
          <p className="text-center py-4 text-gray-500">No accounts to preview</p>
        )}
      </div>
      
      {warnings.length > 0 && (
        <Alert variant="warning" className="bg-amber-50 border-amber-200">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-800">Warning</AlertTitle>
          <AlertDescription className="mt-2 text-amber-700">
            <ul className="list-disc pl-5 text-sm">
              {warnings.map((warning, index) => (
                <li key={index}>{warning}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}
      
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button 
          onClick={onImport}
          disabled={previewAccounts.length === 0}
          variant="default"
        >
          <Check className="mr-2 h-4 w-4" />
          Confirm Import
        </Button>
      </div>
    </div>
  );
};

export default PreviewStep;
