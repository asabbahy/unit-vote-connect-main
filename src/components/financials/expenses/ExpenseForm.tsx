
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChartOfAccount } from '../../../models/financial';
import { ExpenseData } from './types/ExpenseTypes';
import { useExpenseForm } from './hooks/useExpenseForm';
import { 
  DateAmountFields, 
  AccountField,
  EntityFields,
  AdditionalFields 
} from './components/ExpenseFormFields';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Maximize2, File } from "lucide-react";
import ReceiptPreviewModal from './components/ReceiptPreviewModal';

interface ExpenseFormProps {
  initialData: ExpenseData;
  accounts: ChartOfAccount[];
  units: any[];
  vendors: any[];
  onSubmit: (data: ExpenseData) => void;
  capturedImage: string | null;
  uploadedFile?: File | null;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({
  initialData,
  accounts,
  units,
  vendors,
  onSubmit,
  capturedImage,
  uploadedFile
}) => {
  const { form, handleSubmit } = useExpenseForm(initialData, onSubmit);
  const [previewOpen, setPreviewOpen] = useState(false);
  
  // Force a second render after initial mount to ensure form values are populated
  React.useEffect(() => {
    // Reset form with initialData whenever it changes
    if (initialData) {
      form.reset(initialData);
    }
    
    // Debug log to verify if form values are correct
    console.log("ExpenseForm initialData:", initialData);
    console.log("Current form values:", form.getValues());
  }, [initialData, form]);
  
  const renderReceiptPreview = () => {
    if (capturedImage) {
      return (
        <div className="relative mt-1 border rounded-md overflow-hidden w-full max-w-xs h-40 group cursor-pointer" 
            onClick={() => setPreviewOpen(true)}>
          <img 
            src={capturedImage} 
            alt="Captured receipt" 
            className="w-full h-full object-contain" 
            id="receipt-preview"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <Maximize2 className="text-white h-6 w-6" />
          </div>
        </div>
      );
    }
    
    if (uploadedFile && uploadedFile.type === 'application/pdf') {
      return (
        <div
          className="relative mt-1 border rounded-md overflow-hidden w-full max-w-xs h-40 group cursor-pointer flex items-center justify-center"
          onClick={() => setPreviewOpen(true)}
        >
          <File className="h-20 w-20 text-muted-foreground" />
          <div className="mt-2 text-sm font-medium">
            {uploadedFile.name}
          </div>
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <Maximize2 className="text-white h-6 w-6" />
          </div>
        </div>
      );
    }
    
    return null;
  };
  
  return (
    <div className="space-y-4">
      {(capturedImage || uploadedFile) && (
        <div className="mb-4">
          {renderReceiptPreview()}
          <p className="text-xs text-muted-foreground mt-1">Click to view</p>
        </div>
      )}

      <ReceiptPreviewModal 
        imageUrl={capturedImage} 
        pdfFile={uploadedFile?.type === 'application/pdf' ? uploadedFile : null}
        open={previewOpen} 
        onOpenChange={setPreviewOpen} 
      />

      <Form {...form}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <DateAmountFields form={form} />
          <AccountField form={form} accounts={accounts} />
          <AdditionalFields form={form} />
          <EntityFields form={form} vendors={vendors} units={units} />
          
          <Button 
            type="submit" 
            className="bg-terracotta hover:bg-terracotta/90 w-full"
          >
            Record Expense
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ExpenseForm;
