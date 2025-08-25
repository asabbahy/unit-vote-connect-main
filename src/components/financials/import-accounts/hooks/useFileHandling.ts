
import React from 'react';

/**
 * Hook for handling file uploads and text input
 */
export const useFileHandling = (
  setCsvData: (data: string) => void,
  setErrors: (errors: string[]) => void,
  setWarnings: (warnings: string[]) => void,
  parseCSVHeaders: (content: string) => void
) => {
  /**
   * Handle file upload
   */
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setCsvData(content);
      setErrors([]);
      setWarnings([]);
      
      parseCSVHeaders(content);
    };
    
    reader.readAsText(file);
  };
  
  /**
   * Handle text area change
   */
  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCsvData(e.target.value);
    setErrors([]);
    setWarnings([]);
    
    parseCSVHeaders(e.target.value);
  };

  return {
    handleFileUpload,
    handleTextAreaChange
  };
};
