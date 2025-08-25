
import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import CameraCapture from './CameraCapture';
import ExpenseForm from './ExpenseForm';
import { ChartOfAccount } from '../../../models/financial';
import { useExpenseLogger } from './hooks/useExpenseLogger';
import { ExpenseData } from './types/ExpenseTypes';

interface ExpenseLoggerPageProps {
  accounts: ChartOfAccount[];
  units: any[];
  vendors: any[];
  onSuccess: () => void;
}

const ExpenseLoggerPage: React.FC<ExpenseLoggerPageProps> = ({ 
  accounts, 
  units, 
  vendors, 
  onSuccess 
}) => {
  const {
    activeTab,
    setActiveTab,
    capturedImage,
    uploadedFile,
    isProcessing,
    extractedData,
    handleImageCapture,
    handleFileUpload,
    handleSubmit
  } = useExpenseLogger(accounts, vendors, onSuccess);
  
  // Debug log to check extracted data
  useEffect(() => {
    console.log("ExpenseLoggerPage extracted data:", extractedData);
    
    // If we have data and amount, ensure form tab is selected
    if (extractedData && (extractedData.amount || extractedData.description)) {
      console.log("Auto-switching to form tab due to extracted data");
      setActiveTab('form');
    }
  }, [extractedData, setActiveTab]);
  
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Log Expense</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'capture' | 'form')} className="w-full">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="capture">Capture/Upload Receipt</TabsTrigger>
            <TabsTrigger value="form">Enter Details</TabsTrigger>
          </TabsList>
          
          <TabsContent value="capture" className="mt-4">
            <CameraCapture 
              onCapture={handleImageCapture}
              onFileUpload={handleFileUpload}
              isProcessing={isProcessing}
              capturedImage={capturedImage}
              uploadedFile={uploadedFile}
            />
          </TabsContent>
          
          <TabsContent value="form" className="mt-4">
            <ExpenseForm 
              initialData={extractedData}
              accounts={accounts}
              units={units}
              vendors={vendors}
              onSubmit={handleSubmit}
              capturedImage={capturedImage}
              uploadedFile={uploadedFile}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ExpenseLoggerPage;
