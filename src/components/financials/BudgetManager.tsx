
import { useState, useEffect } from 'react';
import { Budget, ChartOfAccount, BudgetVsActualItem } from '../../models/financial';
import { 
  getBudgets, 
  getChartOfAccounts, 
  createBudget, 
  approveBudget,
  getBudgetVsActual,
  formatCurrency 
} from '../../services/financialService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useCommunity } from '@/context/CommunityContext';
import { Plus, Download, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { Progress } from '@/components/ui/progress';

interface BudgetFormValues {
  fiscal_year: string;
  account_code: string;
  budgeted_amount: string;
}

interface BudgetsByYear {
  [year: string]: Budget[];
}

const BudgetManager = () => {
  const [budgets, setBudgets] = useState<BudgetsByYear>({});
  const [accounts, setAccounts] = useState<ChartOfAccount[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeYear, setActiveYear] = useState<string>('');
  const [availableYears, setAvailableYears] = useState<string[]>([]);
  const [budgetVsActual, setBudgetVsActual] = useState<BudgetVsActualItem[]>([]);
  const [activeTab, setActiveTab] = useState('budget');
  
  const { community } = useCommunity();
  const { toast } = useToast();
  
  const [formValues, setFormValues] = useState<BudgetFormValues>({
    fiscal_year: new Date().getFullYear().toString(),
    account_code: '',
    budgeted_amount: ''
  });
  
  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);
  
  // Load budget vs actual when active year changes
  useEffect(() => {
    if (activeYear) {
      loadBudgetVsActual(parseInt(activeYear));
    }
  }, [activeYear]);
  
  const loadData = async () => {
    try {
      setIsLoading(true);
      await Promise.all([loadBudgets(), loadAccounts()]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const loadBudgets = async () => {
    try {
      const budgetsData = await getBudgets(undefined, community?.id);
      
      // Group budgets by fiscal year
      const budgetsByYear: BudgetsByYear = {};
      const years = new Set<string>();
      
      budgetsData.forEach(budget => {
        const year = budget.fiscal_year.toString();
        years.add(year);
        
        if (!budgetsByYear[year]) {
          budgetsByYear[year] = [];
        }
        
        budgetsByYear[year].push(budget);
      });
      
      setBudgets(budgetsByYear);
      
      const yearsList = Array.from(years).sort((a, b) => parseInt(b) - parseInt(a));
      setAvailableYears(yearsList);
      
      // Set active year to most recent, or current year if no budgets exist
      if (yearsList.length > 0) {
        setActiveYear(yearsList[0]);
      } else {
        const currentYear = new Date().getFullYear().toString();
        setActiveYear(currentYear);
        setAvailableYears([currentYear]);
      }
    } catch (error) {
      console.error('Failed to load budgets:', error);
      toast({
        title: 'Error',
        description: 'Failed to load budget data',
        variant: 'destructive'
      });
    }
  };
  
  const loadAccounts = async () => {
    try {
      const accountsData = await getChartOfAccounts(true);
      // Only include revenue and expense accounts for budgeting
      const relevantAccounts = accountsData.filter(account => 
        account.category === 'revenue' || account.category === 'expense');
      setAccounts(relevantAccounts);
    } catch (error) {
      console.error('Failed to load accounts:', error);
      toast({
        title: 'Error',
        description: 'Failed to load accounts',
        variant: 'destructive'
      });
    }
  };
  
  const loadBudgetVsActual = async (fiscalYear: number) => {
    try {
      const budgetVsActualData = await getBudgetVsActual(fiscalYear);
      setBudgetVsActual(budgetVsActualData);
    } catch (error) {
      console.error('Failed to load budget vs actual data:', error);
      toast({
        title: 'Error',
        description: 'Failed to load budget comparison data',
        variant: 'destructive'
      });
    }
  };
  
  const handleCreateBudget = async () => {
    try {
      const newBudget: Partial<Budget> = {
        fiscal_year: parseInt(formValues.fiscal_year),
        account_code: formValues.account_code,
        budgeted_amount: parseFloat(formValues.budgeted_amount),
        community_id: community?.id
      };
      
      await createBudget(newBudget);
      toast({
        title: 'Budget Line Created',
        description: 'Budget line item has been created successfully.'
      });
      
      setShowDialog(false);
      await loadBudgets();
      resetForm();
    } catch (error) {
      console.error('Failed to create budget:', error);
      toast({
        title: 'Error',
        description: 'Failed to create budget',
        variant: 'destructive'
      });
    }
  };
  
  const handleApprove = async (budgetId: string) => {
    try {
      await approveBudget(budgetId, format(new Date(), 'yyyy-MM-dd'));
      toast({
        title: 'Budget Approved',
        description: 'Budget has been approved successfully.'
      });
      loadBudgets();
    } catch (error) {
      console.error('Failed to approve budget:', error);
      toast({
        title: 'Error',
        description: 'Failed to approve budget',
        variant: 'destructive'
      });
    }
  };
  
  const resetForm = () => {
    setFormValues({
      fiscal_year: new Date().getFullYear().toString(),
      account_code: '',
      budgeted_amount: ''
    });
  };
  
  const exportBudgetToCsv = () => {
    if (!activeYear || !budgets[activeYear]) return;
    
    // Create CSV content
    let csvContent = "Account Code,Account Name,Category,Budgeted Amount,Approved\n";
    
    budgets[activeYear].forEach(budget => {
      const account = accounts.find(a => a.account_code === budget.account_code);
      
      csvContent += [
        budget.account_code,
        `"${account?.account_name || ''}"`,
        account?.category || '',
        budget.budgeted_amount,
        budget.approved ? 'Yes' : 'No'
      ].join(',') + '\n';
    });
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `budget_${activeYear}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const exportBudgetVsActualToCsv = () => {
    if (!budgetVsActual.length) return;
    
    // Create CSV content
    let csvContent = "Account Code,Account Name,Category,Budgeted Amount,Actual Amount,Variance,Utilization %,Status\n";
    
    budgetVsActual.forEach(item => {
      csvContent += [
        item.account_code,
        `"${item.account_name}"`,
        item.category,
        item.budgeted_amount,
        item.actual_amount,
        item.variance,
        item.percent_utilized.toFixed(2) + '%',
        item.status
      ].join(',') + '\n';
    });
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `budget_vs_actual_${activeYear}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Budget Management</CardTitle>
          <CardDescription>
            Plan and track your community's financial budget
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => setShowDialog(true)} className="bg-terracotta hover:bg-terracotta/90">
            <Plus size={16} className="mr-2" /> Add Budget Item
          </Button>
          <Button 
            variant="outline" 
            onClick={activeTab === 'budget' ? exportBudgetToCsv : exportBudgetVsActualToCsv}
          >
            <Download size={16} className="mr-2" /> Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="budget">Budget</TabsTrigger>
              <TabsTrigger value="comparison">Budget vs Actual</TabsTrigger>
            </TabsList>
            
            <div className="flex items-center">
              <span className="mr-2 text-sm">Fiscal Year:</span>
              <Select value={activeYear} onValueChange={setActiveYear}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {availableYears.map(year => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <TabsContent value="budget">
            {isLoading ? (
              <div className="flex justify-center py-8">Loading...</div>
            ) : !activeYear || !budgets[activeYear] || budgets[activeYear].length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-gray-500 mb-4">
                  No budget items defined for {activeYear}.
                </p>
                <Button onClick={() => setShowDialog(true)} className="bg-terracotta hover:bg-terracotta/90">
                  <Plus size={16} className="mr-2" /> Create Budget Items
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Account Code</th>
                      <th className="text-left py-2">Account Name</th>
                      <th className="text-left py-2">Category</th>
                      <th className="text-right py-2">Budgeted Amount</th>
                      <th className="text-center py-2">Approved</th>
                      <th className="text-center py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgets[activeYear].map(budget => {
                      const account = accounts.find(a => a.account_code === budget.account_code);
                      
                      return (
                        <tr key={budget.id} className="border-b hover:bg-gray-50">
                          <td className="py-2">{budget.account_code}</td>
                          <td className="py-2">{account?.account_name || ''}</td>
                          <td className="py-2 capitalize">{account?.category || ''}</td>
                          <td className="py-2 text-right">{formatCurrency(budget.budgeted_amount)}</td>
                          <td className="py-2 text-center">
                            {budget.approved ? (
                              <span className="inline-flex items-center text-green-600">
                                <CheckCircle size={16} className="mr-1" /> Yes
                              </span>
                            ) : (
                              <span className="text-gray-500">No</span>
                            )}
                          </td>
                          <td className="py-2 text-center">
                            {!budget.approved && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleApprove(budget.id)}
                              >
                                Approve
                              </Button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    
                    {/* Summary row */}
                    <tr className="bg-muted">
                      <td className="py-2 font-medium" colSpan={3}>Total</td>
                      <td className="py-2 text-right font-medium">
                        {formatCurrency(
                          budgets[activeYear].reduce((sum, budget) => sum + budget.budgeted_amount, 0)
                        )}
                      </td>
                      <td colSpan={2}></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="comparison">
            {isLoading ? (
              <div className="flex justify-center py-8">Loading...</div>
            ) : budgetVsActual.length === 0 ? (
              <div className="flex justify-center py-8 text-gray-500">
                No budget comparison data available for {activeYear}.
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Revenue Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {(() => {
                        const revenueBudget = budgetVsActual
                          .filter(item => item.category === 'revenue')
                          .reduce((sum, item) => sum + item.budgeted_amount, 0);
                        
                        const revenueActual = budgetVsActual
                          .filter(item => item.category === 'revenue')
                          .reduce((sum, item) => sum + item.actual_amount, 0);
                        
                        const percentage = revenueBudget > 0 ? (revenueActual / revenueBudget) * 100 : 0;
                        
                        return (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span>Budgeted:</span>
                              <span className="font-medium">{formatCurrency(revenueBudget)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Actual:</span>
                              <span className="font-medium">{formatCurrency(revenueActual)}</span>
                            </div>
                            <div className="space-y-1">
                              <div className="flex justify-between items-center text-sm">
                                <span>Progress:</span>
                                <span>{percentage.toFixed(1)}%</span>
                              </div>
                              <Progress value={percentage} />
                            </div>
                          </div>
                        );
                      })()}
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Expense Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {(() => {
                        const expenseBudget = budgetVsActual
                          .filter(item => item.category === 'expense')
                          .reduce((sum, item) => sum + item.budgeted_amount, 0);
                        
                        const expenseActual = budgetVsActual
                          .filter(item => item.category === 'expense')
                          .reduce((sum, item) => sum + item.actual_amount, 0);
                        
                        const percentage = expenseBudget > 0 ? (expenseActual / expenseBudget) * 100 : 0;
                        
                        return (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span>Budgeted:</span>
                              <span className="font-medium">{formatCurrency(expenseBudget)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Actual:</span>
                              <span className="font-medium">{formatCurrency(expenseActual)}</span>
                            </div>
                            <div className="space-y-1">
                              <div className="flex justify-between items-center text-sm">
                                <span>Progress:</span>
                                <span>{percentage.toFixed(1)}%</span>
                              </div>
                              <Progress value={percentage} />
                            </div>
                          </div>
                        );
                      })()}
                    </CardContent>
                  </Card>
                </div>
              
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Account</th>
                        <th className="text-left py-2">Category</th>
                        <th className="text-right py-2">Budget</th>
                        <th className="text-right py-2">Actual</th>
                        <th className="text-right py-2">Variance</th>
                        <th className="text-right py-2">% Used</th>
                        <th className="text-center py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Revenue Section */}
                      <tr className="bg-muted">
                        <td colSpan={7} className="py-2 font-medium">Revenue</td>
                      </tr>
                      {budgetVsActual
                        .filter(item => item.category === 'revenue')
                        .map(item => (
                          <tr key={item.account_code} className="border-b hover:bg-gray-50">
                            <td className="py-2">{item.account_code} - {item.account_name}</td>
                            <td className="py-2 capitalize">{item.category}</td>
                            <td className="py-2 text-right">{formatCurrency(item.budgeted_amount)}</td>
                            <td className="py-2 text-right">{formatCurrency(item.actual_amount)}</td>
                            <td className="py-2 text-right">{formatCurrency(item.variance)}</td>
                            <td className="py-2 text-right">{item.percent_utilized.toFixed(1)}%</td>
                            <td className="py-2 text-center">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                item.status === 'On Target' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      
                      {/* Expense Section */}
                      <tr className="bg-muted">
                        <td colSpan={7} className="py-2 font-medium">Expenses</td>
                      </tr>
                      {budgetVsActual
                        .filter(item => item.category === 'expense')
                        .map(item => (
                          <tr key={item.account_code} className="border-b hover:bg-gray-50">
                            <td className="py-2">{item.account_code} - {item.account_name}</td>
                            <td className="py-2 capitalize">{item.category}</td>
                            <td className="py-2 text-right">{formatCurrency(item.budgeted_amount)}</td>
                            <td className="py-2 text-right">{formatCurrency(item.actual_amount)}</td>
                            <td className="py-2 text-right">{formatCurrency(item.variance)}</td>
                            <td className="py-2 text-right">{item.percent_utilized.toFixed(1)}%</td>
                            <td className="py-2 text-center">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                item.status === 'On Target' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
        
        {/* New Budget Dialog */}
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Budget Item</DialogTitle>
              <DialogDescription>
                Create a new budget line item for the fiscal year.
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="fiscal_year">Fiscal Year</Label>
                <Select 
                  value={formValues.fiscal_year} 
                  onValueChange={value => setFormValues({...formValues, fiscal_year: value})}
                >
                  <SelectTrigger id="fiscal_year">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 5 }, (_, i) => {
                      const year = new Date().getFullYear() + i - 2;
                      return (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="account_code">Account</Label>
                <Select 
                  value={formValues.account_code} 
                  onValueChange={value => setFormValues({...formValues, account_code: value})}
                >
                  <SelectTrigger id="account_code">
                    <SelectValue placeholder="Select account" />
                  </SelectTrigger>
                  <SelectContent>
                    {accounts.map(account => (
                      <SelectItem key={account.account_code} value={account.account_code}>
                        {account.account_code} - {account.account_name} ({account.category})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="budgeted_amount">Budgeted Amount</Label>
                <Input 
                  id="budgeted_amount" 
                  type="number" 
                  min="0"
                  step="0.01"
                  value={formValues.budgeted_amount} 
                  onChange={e => setFormValues({...formValues, budgeted_amount: e.target.value})}
                  placeholder="0.00"
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreateBudget} 
                className="bg-terracotta hover:bg-terracotta/90"
                disabled={!formValues.fiscal_year || !formValues.account_code || !formValues.budgeted_amount}
              >
                Add Budget Item
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default BudgetManager;
