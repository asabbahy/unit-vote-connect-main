import React, { useRef, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Camera, RefreshCcw, Maximize2, Upload, File } from 'lucide-react';
import ReceiptPreviewModal from './components/ReceiptPreviewModal';
import { processFileWithOCR } from './utils/ocrProcessing';

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
  onFileUpload: (file: File) => void;
  isProcessing: boolean;
  capturedImage: string | null;
  uploadedFile: File | null;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ 
  onCapture, 
  onFileUpload,
  isProcessing,
  capturedImage,
  uploadedFile
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Could not access the camera. Please ensure camera permissions are granted.');
    }
  }, []);
  
  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  }, []);
  
  const captureImage = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Set canvas dimensions to match video dimensions
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      // Draw video frame to canvas
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Convert canvas to data URL
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        
        // Stop camera
        stopCamera();
        
        // Pass the image data to parent
        onCapture(imageData);
      }
    }
  }, [onCapture, stopCamera]);
  
  const resetCapture = useCallback(() => {
    stopCamera(); // Stop any existing camera stream
    startCamera(); // Restart camera
  }, [startCamera, stopCamera]);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      
      // Check file type
      if (file.type.includes('image/') || file.type === 'application/pdf') {
        onFileUpload(file);
      } else {
        alert('Please upload an image or PDF file.');
      }
    }
  };
  
  const openFileSelector = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  // Clean up on unmount
  React.useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);
  
  const renderPreview = () => {
    if (capturedImage) {
      return (
        <div className="relative group cursor-pointer" onClick={() => setPreviewOpen(true)}>
          <img 
            src={capturedImage} 
            alt="Captured receipt" 
            className="w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <Maximize2 className="text-white h-6 w-6" />
          </div>
        </div>
      );
    } else if (uploadedFile && uploadedFile.type === 'application/pdf') {
      return (
        <div className="relative group cursor-pointer flex items-center justify-center h-full" onClick={() => setPreviewOpen(true)}>
          <File className="h-24 w-24 text-muted-foreground" />
          <div className="absolute bottom-5 left-0 right-0 text-center text-sm font-medium">
            {uploadedFile.name}
          </div>
        </div>
      );
    }
    
    return null;
  };
  
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative bg-black rounded-lg overflow-hidden w-full max-w-md aspect-[4/3] flex items-center justify-center">
        {!cameraActive && !capturedImage && !uploadedFile && !isProcessing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <Camera size={48} className="mb-2 opacity-50" />
            <p className="text-sm text-center opacity-75">Use the camera or upload a receipt</p>
          </div>
        )}
        
        {isProcessing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 z-10">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-3"></div>
              <p>Processing receipt...</p>
            </div>
          </div>
        )}
        
        {(capturedImage || uploadedFile) && !isProcessing && renderPreview()}
        
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className={`w-full h-full object-cover ${!cameraActive || capturedImage || uploadedFile ? 'hidden' : ''}`}
        />
        
        <canvas ref={canvasRef} className="hidden" />
        
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*,application/pdf"
          onChange={handleFileChange}
        />
      </div>
      
      <ReceiptPreviewModal 
        imageUrl={capturedImage} 
        pdfFile={uploadedFile?.type === 'application/pdf' ? uploadedFile : null}
        open={previewOpen} 
        onOpenChange={setPreviewOpen} 
      />
      
      <div className="flex flex-wrap justify-center gap-4 w-full">
        {!cameraActive && !capturedImage && !uploadedFile && !isProcessing && (
          <>
            <Button 
              onClick={startCamera}
              className="bg-terracotta hover:bg-terracotta/90"
            >
              <Camera size={16} className="mr-2" /> Use Camera
            </Button>
            
            <Button 
              onClick={openFileSelector}
              variant="outline"
            >
              <Upload size={16} className="mr-2" /> Upload Receipt
            </Button>
          </>
        )}
        
        {cameraActive && !isProcessing && (
          <Button 
            onClick={captureImage}
            className="bg-terracotta hover:bg-terracotta/90"
          >
            <Camera size={16} className="mr-2" /> Capture Receipt
          </Button>
        )}
        
        {!isProcessing && (capturedImage || uploadedFile || cameraActive) && (
          <Button 
            onClick={resetCapture} 
            variant="outline"
          >
            <RefreshCcw size={16} className="mr-2" /> Reset
          </Button>
        )}
        
        {!cameraActive && !capturedImage && !uploadedFile && !isProcessing && (
          <p className="w-full text-sm text-muted-foreground text-center mt-2">
            You can upload PDF receipts or images from your device
          </p>
        )}
      </div>
      
      <p className="text-sm text-muted-foreground text-center max-w-md">
        {!uploadedFile ? (
          <>Point your camera at the receipt or upload a receipt file. The system will attempt to extract date, amount, vendor and other details.</>
        ) : (
          <>Receipt uploaded. The system will attempt to extract information from your file.</>
        )}
      </p>
    </div>
  );
};

export default CameraCapture;
