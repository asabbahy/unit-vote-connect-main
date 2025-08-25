import { format } from 'date-fns';
import { toast } from '@/hooks/use-toast';
import { ExpenseData } from '../types/ExpenseTypes';
import { ChartOfAccount } from '../../../../models/financial';
import { processImageWithOCRService, fileToBase64 } from './ocrService';
import { mapOCRResultsToExpenseData } from './ocrMapping';

/**
 * Process an image with OCR and extract expense data
 */
export const processImageWithOCR = async (
  imageData: string, 
  accounts: ChartOfAccount[], 
  vendors: any[],
  setIsProcessing: (isProcessing: boolean) => void,
  setExtractedData: (data: ExpenseData) => void,
  setActiveTab: (tab: 'capture' | 'form') => void
) => {
  try {
    // Remove data URL prefix to get just the base64 content
    const base64Image = imageData.split(',')[1];
    const fileType = 'image/jpeg'; // Default to JPEG for camera capture
    
    console.log("Sending image to OCR service...");
    
    // Call OCR service and get results
    const ocrData = await processImageWithOCRService(base64Image, fileType);
    
    console.log("OCR results received:", ocrData);
    
    // Map OCR results to form fields
    const expenseData = mapOCRResultsToExpenseData(ocrData, accounts, vendors);
    setExtractedData(expenseData);
    
    // Switch to form tab for review
    setActiveTab('form');
    
    toast({
      title: 'Receipt Processed',
      description: 'Receipt data has been extracted. Please review and edit as needed.',
    });
  } catch (error) {
    console.error('OCR processing error:', error);
    
    // Handle specific errors with more user-friendly messages
    let errorMessage = 'Could not extract information from the image. Please enter details manually.';
    let variant: 'default' | 'destructive' = 'destructive';
    
    if (error.message) {
      if (error.message.includes('quota exceeded')) {
        errorMessage = 'OCR service quota limit reached. Please try again later or enter details manually.';
        variant = 'default'; // Less alarming for quota issues
      } else if (error.message.includes('non-2xx status')) {
        errorMessage = 'OCR service is temporarily unavailable. Please try again later or enter details manually.';
      }
    }
    
    toast({
      title: 'OCR Processing Unavailable',
      description: errorMessage,
      variant: variant
    });
    
    // Initialize form with empty data but keep the current date
    setExtractedData({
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
    
    // Switch to form tab for manual entry
    setActiveTab('form');
  } finally {
    setIsProcessing(false);
  }
};

/**
 * Process a file (image or PDF) with OCR and extract expense data
 */
export const processFileWithOCR = async (
  file: File, 
  accounts: ChartOfAccount[], 
  vendors: any[],
  setIsProcessing: (isProcessing: boolean) => void,
  setExtractedData: (data: ExpenseData) => void,
  setActiveTab: (tab: 'capture' | 'form') => void,
  setUploadedFile: (file: File | null) => void
) => {
  try {
    setIsProcessing(true);
    setUploadedFile(file);
    
    // Convert file to base64
    const base64Content = await fileToBase64(file);
    
    console.log(`Processing ${file.type} with OCR service...`);
    
    // Call OCR service and get results
    const ocrData = await processImageWithOCRService(base64Content, file.type);
    
    console.log("OCR results received:", ocrData);
    
    // Map OCR results to form fields
    const expenseData = mapOCRResultsToExpenseData(ocrData, accounts, vendors);
    setExtractedData(expenseData);
    
    // Switch to form tab for review
    setActiveTab('form');
    
    toast({
      title: 'Receipt Processed',
      description: `Receipt data has been extracted from ${file.type.includes('image/') ? 'image' : 'PDF'}. Please review and edit as needed.`,
    });
  } catch (error) {
    console.error('File processing error:', error);
    
    // Initialize form with empty data but keep the current date
    setExtractedData({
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
    
    // Handle specific errors with more user-friendly messages
    let errorMessage = 'Could not process the file. Please try again or enter details manually.';
    let variant: 'default' | 'destructive' = 'destructive';
    
    if (error.message) {
      if (error.message.includes('quota exceeded')) {
        errorMessage = 'OCR service quota limit reached. Please try again later or enter details manually.';
        variant = 'default'; // Less alarming for quota issues
      } else if (error.message.includes('non-2xx status')) {
        errorMessage = 'OCR service is currently unavailable. Please try again later or enter details manually.';
      }
    }
    
    toast({
      title: 'Processing Unavailable',
      description: errorMessage,
      variant: variant
    });
    
    // Switch to form tab for manual entry
    setActiveTab('form');
  } finally {
    setIsProcessing(false);
  }
};
