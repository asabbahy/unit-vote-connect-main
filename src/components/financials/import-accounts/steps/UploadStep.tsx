
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface UploadStepProps {
  csvData: string;
  errors: string[];
  isValidating: boolean;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTextAreaChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onContinue: () => void;
}

const UploadStep: React.FC<UploadStepProps> = ({
  csvData,
  errors,
  isValidating,
  onFileUpload,
  onTextAreaChange,
  onContinue
}) => {
  return (
    <div className="grid gap-4 py-2">
      <div className="grid gap-2">
        <label htmlFor="csv-file" className="text-sm font-medium">
          Upload CSV File
        </label>
        
        <div className="grid gap-2">
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="csv-file"
              className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600"
            >
              <div className="flex flex-col items-center justify-center p-3 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">CSV only</p>
              </div>
              <input
                id="csv-file"
                type="file"
                accept=".csv"
                onChange={onFileUpload}
                className="hidden"
              />
            </label>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="px-2 bg-background text-muted-foreground">Or paste CSV content</span>
            </div>
          </div>
          
          <Textarea
            placeholder="Paste CSV content here..."
            value={csvData}
            onChange={onTextAreaChange}
            className="min-h-[200px] font-mono text-sm"
          />
        </div>
      </div>
      
      {errors.length > 0 && (
        <Alert variant="destructive" className="py-2">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>CSV Format Errors</AlertTitle>
          <AlertDescription>
            <ul className="list-disc pl-5 mt-1 text-sm">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}
      
      <div className="flex justify-end">
        <Button
          onClick={onContinue}
          disabled={!csvData.trim() || isValidating}
        >
          Continue to Mapping
        </Button>
      </div>
    </div>
  );
};

export default UploadStep;
