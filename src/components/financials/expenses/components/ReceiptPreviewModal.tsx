
import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Maximize2, Download, File } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ReceiptPreviewModalProps {
  imageUrl: string | null;
  pdfFile: File | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ReceiptPreviewModal: React.FC<ReceiptPreviewModalProps> = ({
  imageUrl,
  pdfFile,
  open,
  onOpenChange
}) => {
  const [pdfObjectUrl, setPdfObjectUrl] = useState<string | null>(null);
  
  useEffect(() => {
    // Create object URL for PDF if available
    if (pdfFile) {
      const url = URL.createObjectURL(pdfFile);
      setPdfObjectUrl(url);
      
      // Clean up object URL when component unmounts
      return () => {
        URL.revokeObjectURL(url);
      };
    }
  }, [pdfFile]);
  
  // Don't render if no content to display
  if (!imageUrl && !pdfFile) return null;
  
  const handleDownload = () => {
    if (imageUrl) {
      // Download image
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `receipt-${new Date().getTime()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (pdfFile) {
      // Download PDF
      const link = document.createElement('a');
      if (pdfObjectUrl) {
        link.href = pdfObjectUrl;
        link.download = pdfFile.name || `receipt-${new Date().getTime()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-[90vw]">
        <DialogHeader>
          <DialogTitle>Receipt Preview</DialogTitle>
          <DialogDescription>
            {pdfFile ? "PDF Receipt Document" : "Full view of the receipt image"}
          </DialogDescription>
        </DialogHeader>
        
        <div className="mt-4 flex justify-center items-center">
          {imageUrl && (
            <img 
              src={imageUrl} 
              alt="Receipt" 
              className="max-h-[70vh] max-w-full object-contain rounded-md" 
            />
          )}
          
          {pdfFile && pdfObjectUrl && (
            <div className="w-full h-[70vh]">
              <object
                data={pdfObjectUrl}
                type="application/pdf"
                width="100%"
                height="100%"
                className="rounded-md"
              >
                <div className="flex flex-col items-center justify-center h-full bg-muted p-8 rounded-md text-center">
                  <File className="h-16 w-16 text-muted-foreground mb-4" />
                  <p className="mb-2">Your browser doesn't support PDF preview.</p>
                  <Button onClick={handleDownload}>Download PDF</Button>
                </div>
              </object>
            </div>
          )}
        </div>
        
        <div className="mt-4 flex justify-end">
          <Button variant="outline" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" /> Download Receipt
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReceiptPreviewModal;
