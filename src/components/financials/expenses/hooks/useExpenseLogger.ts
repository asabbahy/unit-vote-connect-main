
import { useState } from 'react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { ChartOfAccount, PaymentMethod, Currency } from '../../../../models/financial';
import { ExpenseData } from '../types/ExpenseTypes';
import { processImageWithOCR, processFileWithOCR } from '../utils/ocrProcessing';
import { createLedgerEntry } from '../../../../services/financialService';

export const useExpenseLogger = (
  accounts: ChartOfAccount[],
  vendors: any[],
  onSuccess: () => void
) => {
  const [activeTab, setActiveTab] = useState<'capture' | 'form'>('capture');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<ExpenseData>({
    date: format(new Date(), 'yyyy-MM-dd'),
    account_code: '',
    description: '',
    amount: '',
    currency: 'USD', // Default to USD
    unit_id: '',
    vendor_id: '',
    reference_id: '',
    payment_method: '',
    notes: ''
  });
  
  const { toast } = useToast();
  
  const handleImageCapture = (imageData: string) => {
    setCapturedImage(imageData);
    setUploadedFile(null);
    setIsProcessing(true);
    
    console.log("Image captured, processing with OCR...");
    
    // Process the image with OCR
    processImageWithOCR(
      imageData, 
      accounts, 
      vendors, 
      setIsProcessing, 
      setExtractedData, 
      setActiveTab
    );
  };
  
  const handleFileUpload = (file: File) => {
    setCapturedImage(null);
    setIsProcessing(true);
    
    console.log("File uploaded, processing with OCR...");
    
    // Process the uploaded file
    processFileWithOCR(
      file,
      accounts,
      vendors,
      setIsProcessing,
      setExtractedData,
      setActiveTab,
      setUploadedFile
    );
  };
  
  const handleSubmit = async (formData: ExpenseData) => {
    try {
      console.log("Submitting expense data:", formData);
      
      // Converting expense data to ledger entry
      const amount = parseFloat(formData.amount);
      
      const ledgerEntry = {
        date: formData.date,
        account_code: formData.account_code,
        description: formData.description,
        debit: amount, // Expense is a debit
        credit: 0,
        unit_id: formData.unit_id !== 'none' ? formData.unit_id || undefined : undefined,
        vendor_id: formData.vendor_id !== 'none' ? formData.vendor_id || undefined : undefined,
        reference_id: formData.reference_id || undefined,
        payment_method: formData.payment_method !== 'no_method' ? formData.payment_method as PaymentMethod || undefined : undefined,
        currency: formData.currency as Currency, // Explicit type casting to ensure it's a valid Currency
        notes: formData.notes || undefined
      };
      
      await createLedgerEntry(ledgerEntry);
      
      toast({
        title: 'Expense Recorded',
        description: 'The expense has been successfully added to the ledger.',
      });
      
      // Reset form and state
      setCapturedImage(null);
      setUploadedFile(null);
      setExtractedData({
        date: format(new Date(), 'yyyy-MM-dd'),
        account_code: '',
        description: '',
        amount: '',
        currency: 'USD', // Reset to USD default
        unit_id: '',
        vendor_id: '',
        reference_id: '',
        payment_method: '',
        notes: ''
      });
      
      // Notify parent component
      onSuccess();
      
      // Back to capture tab
      setActiveTab('capture');
      
    } catch (error) {
      console.error('Failed to record expense:', error);
      toast({
        title: 'Error',
        description: 'Failed to record the expense. Please try again.',
        variant: 'destructive'
      });
    }
  };
  
  return {
    activeTab,
    setActiveTab,
    capturedImage,
    uploadedFile,
    isProcessing,
    extractedData,
    handleImageCapture,
    handleFileUpload,
    handleSubmit
  };
};
