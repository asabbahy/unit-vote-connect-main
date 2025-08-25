
import React from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertCircle, ArrowRight, InfoIcon } from 'lucide-react';
import { ColumnMapping, FIELD_LABELS } from '../types';

interface MapStepProps {
  columnMappings: ColumnMapping[];
  csvHeaders: string[];
  errors: string[];
  onColumnMappingChange: (index: number, csvColumn: string) => void;
  onBack: () => void;
  onPreview: () => void;
}

const MapStep: React.FC<MapStepProps> = ({
  columnMappings,
  csvHeaders,
  errors,
  onColumnMappingChange,
  onBack,
  onPreview
}) => {
  return (
    <div className="grid gap-3 py-2 max-h-[70vh] overflow-y-auto">
      <h3 className="text-lg font-medium">Map CSV Columns to Account Fields</h3>
      <p className="text-sm text-muted-foreground">
        Match your CSV columns to the corresponding account fields.
        Required fields are marked with an asterisk (*).
      </p>
      
      <Alert variant="default" className="py-2 bg-blue-50 border-blue-200 text-blue-800">
        <InfoIcon className="h-4 w-4" />
        <AlertTitle>Auto Category Mapping</AlertTitle>
        <AlertDescription className="text-sm">
          Common category names like "Income", "Operating Expense", etc. will be automatically 
          mapped to the appropriate system categories (revenue, expense, asset, liability, equity, reserve).
        </AlertDescription>
      </Alert>
      
      <div className="border rounded-md p-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/3">Account Field</TableHead>
              <TableHead className="w-2/3">CSV Column</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="max-h-[40vh] overflow-y-auto">
            {columnMappings.map((mapping, index) => (
              <TableRow key={index}>
                <TableCell className="py-2">
                  {FIELD_LABELS[mapping.accountField]}
                  {mapping.required && <span className="text-red-500 ml-1">*</span>}
                </TableCell>
                <TableCell className="py-2">
                  <select
                    className="w-full p-1 border rounded text-sm"
                    value={mapping.csvColumn}
                    onChange={(e) => onColumnMappingChange(index, e.target.value)}
                  >
                    <option value="">-- Select Column --</option>
                    {csvHeaders.map((header) => (
                      <option key={header} value={header}>
                        {header}
                      </option>
                    ))}
                  </select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {errors.length > 0 && (
        <Alert variant="destructive" className="py-2">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Mapping Errors</AlertTitle>
          <AlertDescription>
            <ul className="list-disc pl-5 mt-1 text-sm">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}
      
      <div className="flex justify-between pt-2 sticky bottom-0 bg-background">
        <Button variant="outline" onClick={onBack} size="sm">
          Back
        </Button>
        <Button onClick={onPreview} size="sm">
          <ArrowRight className="mr-2 h-4 w-4" />
          Preview Data
        </Button>
      </div>
    </div>
  );
};

export default MapStep;
