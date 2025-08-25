
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent 
} from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { PlusCircle, Receipt, CheckCheck, X } from 'lucide-react';
import ExpenseLoggerPage from './ExpenseLoggerPage';
import ExpenseApprovalList from './ExpenseApprovalList';
import { useMockData } from './hooks/useMockData';

const ExpenseManager: React.FC = () => {
  const [activeView, setActiveView] = useState<'log' | 'approve'>('log');
  const [showExpenseLogger, setShowExpenseLogger] = useState(false);
  const { user } = useAuth();
  const isBoard = user?.role === 'board';
  
  const { 
    accounts, 
    units, 
    vendors, 
    pendingExpenses 
  } = useMockData();
  
  const handleExpenseSuccess = () => {
    setShowExpenseLogger(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Expense Management</h2>
          <p className="text-muted-foreground">Log and manage community expenses</p>
        </div>
        
        <Button 
          onClick={() => setShowExpenseLogger(true)} 
          className="bg-terracotta hover:bg-terracotta/90"
        >
          <PlusCircle className="mr-2 h-4 w-4" /> Log New Expense
        </Button>
      </div>

      {showExpenseLogger ? (
        <ExpenseLoggerPage 
          accounts={accounts}
          units={units}
          vendors={vendors}
          onSuccess={handleExpenseSuccess}
        />
      ) : (
        <>
          {isBoard && (
            <Tabs 
              defaultValue="log" 
              value={activeView}
              onValueChange={(value) => setActiveView(value as 'log' | 'approve')}
              className="w-full"
            >
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="log">
                  <Receipt className="mr-2 h-4 w-4" /> Log Expenses
                </TabsTrigger>
                <TabsTrigger value="approve">
                  <CheckCheck className="mr-2 h-4 w-4" /> Approve Expenses
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="log">
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle>Recent Expenses</CardTitle>
                    <CardDescription>View and manage recently logged expenses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {pendingExpenses.length > 0 ? (
                      <div className="grid gap-4">
                        {pendingExpenses.map(expense => (
                          <div key={expense.id} className="flex items-center justify-between p-4 border rounded-md">
                            <div>
                              <p className="font-medium">{expense.description}</p>
                              <p className="text-sm text-muted-foreground">{expense.date} · ${expense.amount}</p>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => setShowExpenseLogger(true)}>
                              View
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-8 text-center">
                        <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium">No Recent Expenses</h3>
                        <p className="text-muted-foreground mt-1 mb-4">
                          Log your first expense by clicking the button below
                        </p>
                        <Button 
                          onClick={() => setShowExpenseLogger(true)}
                          className="bg-terracotta hover:bg-terracotta/90"
                        >
                          <PlusCircle className="mr-2 h-4 w-4" /> Log New Expense
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="approve">
                <ExpenseApprovalList expenses={pendingExpenses} />
              </TabsContent>
            </Tabs>
          )}
          
          {!isBoard && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Expenses</CardTitle>
                <CardDescription>View and manage your logged expenses</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingExpenses.length > 0 ? (
                  <div className="grid gap-4">
                    {pendingExpenses.map(expense => (
                      <div key={expense.id} className="flex items-center justify-between p-4 border rounded-md">
                        <div>
                          <p className="font-medium">{expense.description}</p>
                          <p className="text-sm text-muted-foreground">{expense.date} · ${expense.amount}</p>
                          <p className="text-xs mt-1 px-2 py-0.5 rounded bg-amber-100 text-amber-800 inline-block">
                            {expense.status}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => setShowExpenseLogger(true)}>
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium">No Recent Expenses</h3>
                    <p className="text-muted-foreground mt-1 mb-4">
                      Log your first expense by clicking the button below
                    </p>
                    <Button 
                      onClick={() => setShowExpenseLogger(true)}
                      className="bg-terracotta hover:bg-terracotta/90"
                    >
                      <PlusCircle className="mr-2 h-4 w-4" /> Log New Expense
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default ExpenseManager;
