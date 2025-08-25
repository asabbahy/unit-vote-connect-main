
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCheck, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ReceiptPreviewModal from './components/ReceiptPreviewModal';
import { ExpenseWithStatus } from './types/ExpenseTypes';

interface ExpenseApprovalListProps {
  expenses: ExpenseWithStatus[];
}

const ExpenseApprovalList = ({ expenses }: ExpenseApprovalListProps) => {
  const [pendingExpenses, setPendingExpenses] = useState<ExpenseWithStatus[]>(expenses);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    // In a real app, this would call an API to approve the expense
    setPendingExpenses(prev => 
      prev.map(expense => 
        expense.id === id 
          ? { ...expense, status: 'approved' } 
          : expense
      )
    );
    
    toast({
      title: "Expense approved",
      description: "The expense has been approved and will be processed.",
    });
  };
  
  const handleReject = (id: string) => {
    // In a real app, this would call an API to reject the expense
    setPendingExpenses(prev => 
      prev.map(expense => 
        expense.id === id 
          ? { ...expense, status: 'rejected' } 
          : expense
      )
    );
    
    toast({
      title: "Expense rejected",
      description: "The expense has been rejected and will not be processed.",
      variant: "destructive",
    });
  };
  
  const handleViewReceipt = (imageUrl: string) => {
    setPreviewImage(imageUrl);
    setIsPreviewOpen(true);
  };
  
  const pendingForReview = pendingExpenses.filter(expense => expense.status === 'pending');

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle>Pending Approval</CardTitle>
        <CardDescription>Review and approve expense submissions</CardDescription>
      </CardHeader>
      <CardContent>
        {pendingForReview.length > 0 ? (
          <div className="space-y-4">
            {pendingForReview.map(expense => (
              <div 
                key={expense.id} 
                className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-medium">{expense.description}</h4>
                    <p className="text-sm text-muted-foreground">
                      {new Date(expense.date).toLocaleDateString()} · ${parseFloat(expense.amount).toFixed(2)}
                    </p>
                  </div>
                  <Badge 
                    variant={expense.status === 'pending' ? 'outline' : 
                            expense.status === 'approved' ? 'default' : 'destructive'}
                  >
                    {expense.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Submitted by</p>
                    <p className="text-sm">{expense.submittedBy || 'Unknown'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Category</p>
                    <p className="text-sm">{expense.category || 'Uncategorized'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Reference #</p>
                    <p className="text-sm">{expense.reference_id || 'N/A'}</p>
                  </div>
                </div>
                
                {expense.receiptUrl && (
                  <div className="mt-3">
                    <div 
                      className="cursor-pointer inline-block border rounded overflow-hidden"
                      onClick={() => handleViewReceipt(expense.receiptUrl!)}
                    >
                      <img 
                        src={expense.receiptUrl} 
                        alt="Receipt" 
                        className="h-16 w-auto object-cover"
                      />
                    </div>
                  </div>
                )}
                
                <div className="mt-4 flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleReject(expense.id)}
                  >
                    <X className="mr-1 h-4 w-4" /> Reject
                  </Button>
                  <Button 
                    className="bg-terracotta hover:bg-terracotta/90"
                    size="sm"
                    onClick={() => handleApprove(expense.id)}
                  >
                    <CheckCheck className="mr-1 h-4 w-4" /> Approve
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCheck className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No Pending Expenses</h3>
            <p className="text-muted-foreground mt-1">
              All expenses have been reviewed
            </p>
          </div>
        )}
      </CardContent>
      
      <ReceiptPreviewModal
        imageUrl={previewImage}
        pdfFile={null}
        open={isPreviewOpen}
        onOpenChange={setIsPreviewOpen}
      />
    </Card>
  );
};

export default ExpenseApprovalList;
