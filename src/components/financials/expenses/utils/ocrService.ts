
import { format } from 'date-fns';
import { toast } from '@/hooks/use-toast';
import { supabase } from '../../../../integrations/supabase/client';

/**
 * Sends an image to the OCR service for processing
 * @param base64Image Base64-encoded image data
 * @param fileType Optional file type (MIME type)
 * @returns Processed OCR data
 */
export const processImageWithOCRService = async (base64Image: string, fileType?: string) => {
  console.log("Sending image to OCR service...");
  
  try {
    // Call OCR function using Supabase client
    const { data, error } = await supabase.functions.invoke('ocr-expense-receipt', {
      body: { 
        image: base64Image,
        fileType: fileType
      }
    });
    
    // Check for error response from Supabase
    if (error) {
      console.error('OCR service returned error:', error);
      
      // Special handling for quota exceeded errors
      if (error.message && error.message.toLowerCase().includes('quota exceeded')) {
        throw new Error('OpenAI API quota exceeded. Please try again later or enter details manually.');
      }
      
      throw new Error(`OCR processing failed: ${error.message || 'Unknown error'}`);
    }
    
    if (!data) {
      console.error('OCR service returned empty response');
      throw new Error('OCR service returned an empty response');
    }
    
    console.log("OCR results received:", data);
    
    // If there's an error in the response data
    if (data.error) {
      console.error('OCR service returned error:', data.error, data.details || '');
      
      // Handle specific OpenAI quota exceeded error
      if (data.error === 'OpenAI API quota exceeded' || 
          (data.details && data.details.toLowerCase().includes('insufficient_quota'))) {
        throw new Error(`OpenAI API quota exceeded. Please try again later or enter details manually.`);
      }
      
      throw new Error(`OCR processing failed: ${data.error}`);
    }
    
    return data;
  } catch (error) {
    console.error('Error processing image with OCR:', error);
    throw error;
  }
};

/**
 * Converts a File object to base64 string
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix to get just the base64 content
      const base64Content = result.split(',')[1];
      resolve(base64Content);
    };
    reader.onerror = (error) => reject(error);
  });
};
