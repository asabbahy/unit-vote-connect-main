
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ChartOfAccount } from '@/models/financial';
import { useImportAccounts } from './useImportAccounts';
import UploadStep from './steps/UploadStep';
import MapStep from './steps/MapStep';
import PreviewStep from './steps/PreviewStep';
import { ImportAccountsDialogProps } from './types';

const ImportAccountsDialog: React.FC<ImportAccountsDialogProps> = ({ 
  open, 
  onClose, 
  onImport, 
  existingAccounts = [] 
}) => {
  const {
    csvData,
    errors,
    warnings,
    isValidating,
    allowOverwrite,
    setAllowOverwrite,
    currentStep,
    setCurrentStep,
    csvHeaders,
    columnMappings,
    previewAccounts,
    handleFileUpload,
    handleTextAreaChange,
    handleColumnMappingChange,
    validateAndParse,
    handlePreview
  } = useImportAccounts(open, existingAccounts);
  
  const handleImport = () => {
    try {
      setCurrentStep('import');
      onImport(previewAccounts, allowOverwrite);
      onClose();
    } catch (error) {
      console.error('Import failed:', error);
    }
  };
  
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'upload':
        return (
          <UploadStep
            csvData={csvData}
            errors={errors}
            isValidating={isValidating}
            onFileUpload={handleFileUpload}
            onTextAreaChange={handleTextAreaChange}
            onContinue={validateAndParse}
          />
        );
      case 'map':
        return (
          <MapStep
            columnMappings={columnMappings}
            csvHeaders={csvHeaders}
            errors={errors}
            onColumnMappingChange={handleColumnMappingChange}
            onBack={() => setCurrentStep('upload')}
            onPreview={handlePreview}
          />
        );
      case 'preview':
        return (
          <PreviewStep
            previewAccounts={previewAccounts}
            warnings={warnings}
            allowOverwrite={allowOverwrite}
            setAllowOverwrite={setAllowOverwrite}
            onBack={() => setCurrentStep('map')}
            onImport={handleImport}
          />
        );
      default:
        return (
          <UploadStep
            csvData={csvData}
            errors={errors}
            isValidating={isValidating}
            onFileUpload={handleFileUpload}
            onTextAreaChange={handleTextAreaChange}
            onContinue={validateAndParse}
          />
        );
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-2">
          <DialogTitle>Import Chart of Accounts</DialogTitle>
          <DialogDescription>
            Upload a CSV file with account data or paste the CSV content directly.
          </DialogDescription>
        </DialogHeader>
        
        {renderCurrentStep()}
      </DialogContent>
    </Dialog>
  );
};

export default ImportAccountsDialog;
