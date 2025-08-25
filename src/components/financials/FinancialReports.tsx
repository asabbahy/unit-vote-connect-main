
import { useState, useEffect } from 'react';
import { TrialBalanceItem, UnitStatementItem } from '../../models/financial';
import { getTrialBalance, getUnitStatement, formatCurrency } from '../../services/financialService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useCommunity } from '@/context/CommunityContext';
import { Download } from 'lucide-react';
import { format } from 'date-fns';

const FinancialReports = () => {
  const [trialBalance, setTrialBalance] = useState<TrialBalanceItem[]>([]);
  const [unitStatements, setUnitStatements] = useState<UnitStatementItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('trial-balance');
  const [selectedUnit, setSelectedUnit] = useState<string>('');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('');
  const [availablePeriods, setAvailablePeriods] = useState<string[]>([]);
  
  const { units } = useCommunity();
  const { toast } = useToast();
  
  // Load trial balance on component mount
  useEffect(() => {
    if (activeTab === 'trial-balance') {
      loadTrialBalance();
    }
  }, [activeTab]);
  
  // Load unit statements when unit or period selection changes
  useEffect(() => {
    if (selectedUnit && activeTab === 'unit-statements') {
      loadUnitStatements(selectedUnit, selectedPeriod);
    }
  }, [selectedUnit, selectedPeriod, activeTab]);
  
  // Set first unit as selected when units are loaded
  useEffect(() => {
    if (units.length > 0 && !selectedUnit) {
      setSelectedUnit(units[0].id);
    }
  }, [units]);
  
  const loadTrialBalance = async () => {
    try {
      setIsLoading(true);
      const data = await getTrialBalance();
      setTrialBalance(data);
    } catch (error) {
      console.error('Failed to load trial balance:', error);
      toast({
        title: 'Error',
        description: 'Failed to load trial balance report',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const loadUnitStatements = async (unitId: string, period?: string) => {
    try {
      setIsLoading(true);
      const data = await getUnitStatement(unitId, period);
      setUnitStatements(data);
      
      // Extract unique periods
      const periods = Array.from(new Set(data.map(item => item.period)))
        .sort()
        .reverse();
      
      setAvailablePeriods(periods);
      
      // Set first period as selected if none selected yet
      if (periods.length > 0 && !selectedPeriod) {
        setSelectedPeriod(periods[0]);
      }
    } catch (error) {
      console.error('Failed to load unit statements:', error);
      toast({
        title: 'Error',
        description: 'Failed to load unit statement',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const exportTrialBalanceToCsv = () => {
    // Create CSV content
    let csvContent = "Account Code,Account Name,Category,Debit Total,Credit Total,Net Balance,Type\n";
    
    trialBalance.forEach(item => {
      csvContent += [
        item.account_code,
        `"${item.account_name}"`,
        item.category,
        item.debit_total,
        item.credit_total,
        item.net_balance,
        item.type
      ].join(',') + '\n';
    });
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `trial_balance_${format(new Date(), 'yyyyMMdd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const exportUnitStatementToCsv = () => {
    if (!selectedUnit || !selectedPeriod) return;
    
    const unit = units.find(u => u.id === selectedUnit);
    if (!unit) return;
    
    // Create CSV content
    let csvContent = "Period,Account Code,Account Name,Charged Amount,Payment Received,Balance,Allocation %\n";
    
    const filteredStatements = unitStatements.filter(item => 
      item.unit_id === selectedUnit && item.period === selectedPeriod
    );
    
    filteredStatements.forEach(item => {
      csvContent += [
        format(new Date(item.period), 'yyyy-MM'),
        item.account_code,
        `"${item.account_name}"`,
        item.charged_amount,
        item.payment_received,
        item.balance,
        item.allocation_percentage.toFixed(2) + '%'
      ].join(',') + '\n';
    });
    
    // Add totals
    const totalCharged = filteredStatements.reduce((sum, item) => sum + item.charged_amount, 0);
    const totalPayments = filteredStatements.reduce((sum, item) => sum + item.payment_received, 0);
    const totalBalance = filteredStatements.reduce((sum, item) => sum + item.balance, 0);
    
    csvContent += [
      '',
      '',
      '"TOTAL"',
      totalCharged,
      totalPayments,
      totalBalance,
      ''
    ].join(',') + '\n';
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `unit_${unit.number}_statement_${format(new Date(selectedPeriod), 'yyyyMM')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const filteredUnitStatements = selectedPeriod 
    ? unitStatements.filter(item => item.period === selectedPeriod)
    : unitStatements;
  
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Financial Reports</CardTitle>
          <CardDescription>
            View financial statements and reports
          </CardDescription>
        </div>
        <Button 
          variant="outline" 
          onClick={activeTab === 'trial-balance' ? exportTrialBalanceToCsv : exportUnitStatementToCsv}
        >
          <Download size={16} className="mr-2" /> Export
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="trial-balance">Trial Balance</TabsTrigger>
            <TabsTrigger value="unit-statements">Unit Statements</TabsTrigger>
          </TabsList>
          
          <TabsContent value="trial-balance">
            {isLoading ? (
              <div className="flex justify-center py-8">Loading...</div>
            ) : trialBalance.length === 0 ? (
              <div className="flex justify-center py-8 text-gray-500">
                No trial balance data available.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Account Code</th>
                      <th className="text-left py-2">Account Name</th>
                      <th className="text-left py-2">Category</th>
                      <th className="text-right py-2">Debit</th>
                      <th className="text-right py-2">Credit</th>
                      <th className="text-right py-2">Balance</th>
                      <th className="text-center py-2">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Assets Section */}
                    <tr className="bg-muted">
                      <td colSpan={7} className="py-2 font-medium">Assets</td>
                    </tr>
                    {trialBalance
                      .filter(item => item.category === 'asset')
                      .map(item => (
                        <tr key={item.account_code} className="border-b hover:bg-gray-50">
                          <td className="py-2">{item.account_code}</td>
                          <td className="py-2">{item.account_name}</td>
                          <td className="py-2 capitalize">{item.category}</td>
                          <td className="py-2 text-right">{formatCurrency(item.debit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.credit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.net_balance)}</td>
                          <td className="py-2 text-center">{item.type}</td>
                        </tr>
                      ))}
                    {/* Asset Totals */}
                    <tr className="border-b font-medium">
                      <td colSpan={3} className="py-2">Total Assets</td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'asset')
                            .reduce((sum, item) => sum + item.debit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'asset')
                            .reduce((sum, item) => sum + item.credit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'asset')
                            .reduce((sum, item) => sum + item.net_balance, 0)
                        )}
                      </td>
                      <td></td>
                    </tr>
                    
                    {/* Liabilities Section */}
                    <tr className="bg-muted">
                      <td colSpan={7} className="py-2 font-medium">Liabilities</td>
                    </tr>
                    {trialBalance
                      .filter(item => item.category === 'liability')
                      .map(item => (
                        <tr key={item.account_code} className="border-b hover:bg-gray-50">
                          <td className="py-2">{item.account_code}</td>
                          <td className="py-2">{item.account_name}</td>
                          <td className="py-2 capitalize">{item.category}</td>
                          <td className="py-2 text-right">{formatCurrency(item.debit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.credit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.net_balance)}</td>
                          <td className="py-2 text-center">{item.type}</td>
                        </tr>
                      ))}
                    {/* Liability Totals */}
                    <tr className="border-b font-medium">
                      <td colSpan={3} className="py-2">Total Liabilities</td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'liability')
                            .reduce((sum, item) => sum + item.debit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'liability')
                            .reduce((sum, item) => sum + item.credit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'liability')
                            .reduce((sum, item) => sum + item.net_balance, 0)
                        )}
                      </td>
                      <td></td>
                    </tr>
                    
                    {/* Equity Section */}
                    <tr className="bg-muted">
                      <td colSpan={7} className="py-2 font-medium">Equity</td>
                    </tr>
                    {trialBalance
                      .filter(item => item.category === 'equity')
                      .map(item => (
                        <tr key={item.account_code} className="border-b hover:bg-gray-50">
                          <td className="py-2">{item.account_code}</td>
                          <td className="py-2">{item.account_name}</td>
                          <td className="py-2 capitalize">{item.category}</td>
                          <td className="py-2 text-right">{formatCurrency(item.debit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.credit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.net_balance)}</td>
                          <td className="py-2 text-center">{item.type}</td>
                        </tr>
                      ))}
                    {/* Equity Totals */}
                    <tr className="border-b font-medium">
                      <td colSpan={3} className="py-2">Total Equity</td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'equity')
                            .reduce((sum, item) => sum + item.debit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'equity')
                            .reduce((sum, item) => sum + item.credit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'equity')
                            .reduce((sum, item) => sum + item.net_balance, 0)
                        )}
                      </td>
                      <td></td>
                    </tr>
                    
                    {/* Revenue Section */}
                    <tr className="bg-muted">
                      <td colSpan={7} className="py-2 font-medium">Revenue</td>
                    </tr>
                    {trialBalance
                      .filter(item => item.category === 'revenue')
                      .map(item => (
                        <tr key={item.account_code} className="border-b hover:bg-gray-50">
                          <td className="py-2">{item.account_code}</td>
                          <td className="py-2">{item.account_name}</td>
                          <td className="py-2 capitalize">{item.category}</td>
                          <td className="py-2 text-right">{formatCurrency(item.debit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.credit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.net_balance)}</td>
                          <td className="py-2 text-center">{item.type}</td>
                        </tr>
                      ))}
                    {/* Revenue Totals */}
                    <tr className="border-b font-medium">
                      <td colSpan={3} className="py-2">Total Revenue</td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'revenue')
                            .reduce((sum, item) => sum + item.debit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'revenue')
                            .reduce((sum, item) => sum + item.credit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'revenue')
                            .reduce((sum, item) => sum + item.net_balance, 0)
                        )}
                      </td>
                      <td></td>
                    </tr>
                    
                    {/* Expense Section */}
                    <tr className="bg-muted">
                      <td colSpan={7} className="py-2 font-medium">Expenses</td>
                    </tr>
                    {trialBalance
                      .filter(item => item.category === 'expense')
                      .map(item => (
                        <tr key={item.account_code} className="border-b hover:bg-gray-50">
                          <td className="py-2">{item.account_code}</td>
                          <td className="py-2">{item.account_name}</td>
                          <td className="py-2 capitalize">{item.category}</td>
                          <td className="py-2 text-right">{formatCurrency(item.debit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.credit_total)}</td>
                          <td className="py-2 text-right">{formatCurrency(item.net_balance)}</td>
                          <td className="py-2 text-center">{item.type}</td>
                        </tr>
                      ))}
                    {/* Expense Totals */}
                    <tr className="border-b font-medium">
                      <td colSpan={3} className="py-2">Total Expenses</td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'expense')
                            .reduce((sum, item) => sum + item.debit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'expense')
                            .reduce((sum, item) => sum + item.credit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance
                            .filter(item => item.category === 'expense')
                            .reduce((sum, item) => sum + item.net_balance, 0)
                        )}
                      </td>
                      <td></td>
                    </tr>
                    
                    {/* Grand Total */}
                    <tr className="bg-muted font-medium">
                      <td colSpan={3} className="py-2">GRAND TOTAL</td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance.reduce((sum, item) => sum + item.debit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance.reduce((sum, item) => sum + item.credit_total, 0)
                        )}
                      </td>
                      <td className="py-2 text-right">
                        {formatCurrency(
                          trialBalance.reduce((sum, item) => sum + item.net_balance, 0)
                        )}
                      </td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="unit-statements">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="w-full md:w-1/2">
                <label htmlFor="unit-select" className="block text-sm font-medium mb-1">Unit</label>
                <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                  <SelectTrigger id="unit-select" className="w-full">
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {units.map(unit => (
                      <SelectItem key={unit.id} value={unit.id}>
                        Unit {unit.number}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="w-full md:w-1/2">
                <label htmlFor="period-select" className="block text-sm font-medium mb-1">Period</label>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger id="period-select" className="w-full" disabled={availablePeriods.length === 0}>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    {availablePeriods.map(period => (
                      <SelectItem key={period} value={period}>
                        {format(new Date(period), 'MMMM yyyy')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center py-8">Loading...</div>
            ) : !selectedUnit || filteredUnitStatements.length === 0 ? (
              <div className="flex justify-center py-8 text-gray-500">
                {!selectedUnit ? 'Please select a unit.' : 'No statement data available for the selected period.'}
              </div>
            ) : (
              <div>
                <Card className="mb-6">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Statement Summary</CardTitle>
                    <CardDescription>
                      {selectedPeriod ? format(new Date(selectedPeriod), 'MMMM yyyy') : 'All periods'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const totalCharged = filteredUnitStatements.reduce(
                        (sum, item) => sum + item.charged_amount, 0
                      );
                      
                      const totalPayments = filteredUnitStatements.reduce(
                        (sum, item) => sum + item.payment_received, 0
                      );
                      
                      const totalBalance = filteredUnitStatements.reduce(
                        (sum, item) => sum + item.balance, 0
                      );
                      
                      const unit = units.find(u => u.id === selectedUnit);
                      
                      return (
                        <div className="space-y-4">
                          <div className="pb-4 border-b">
                            <div className="text-sm text-muted-foreground mb-1">Unit</div>
                            <div className="font-medium">{unit ? `Unit ${unit.number}` : 'N/A'}</div>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span>Total Charges:</span>
                            <span className="font-medium">{formatCurrency(totalCharged)}</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span>Total Payments:</span>
                            <span className="font-medium text-green-600">{formatCurrency(totalPayments)}</span>
                          </div>
                          
                          <div className="flex justify-between items-center pt-2 border-t">
                            <span className="font-medium">Current Balance:</span>
                            <span className={`font-medium ${totalBalance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                              {formatCurrency(totalBalance)}
                            </span>
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Account</th>
                        <th className="text-right py-2">Charged Amount</th>
                        <th className="text-right py-2">Payment Received</th>
                        <th className="text-right py-2">Balance</th>
                        <th className="text-right py-2">Allocation %</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUnitStatements.map(statement => (
                        <tr key={`${statement.account_code}-${statement.period}`} className="border-b hover:bg-gray-50">
                          <td className="py-2">{statement.account_code} - {statement.account_name}</td>
                          <td className="py-2 text-right">{formatCurrency(statement.charged_amount)}</td>
                          <td className="py-2 text-right">{formatCurrency(statement.payment_received)}</td>
                          <td className="py-2 text-right">{formatCurrency(statement.balance)}</td>
                          <td className="py-2 text-right">{statement.allocation_percentage.toFixed(2)}%</td>
                        </tr>
                      ))}
                      
                      {/* Total Row */}
                      <tr className="bg-muted font-medium">
                        <td className="py-2">TOTAL</td>
                        <td className="py-2 text-right">
                          {formatCurrency(
                            filteredUnitStatements.reduce((sum, item) => sum + item.charged_amount, 0)
                          )}
                        </td>
                        <td className="py-2 text-right">
                          {formatCurrency(
                            filteredUnitStatements.reduce((sum, item) => sum + item.payment_received, 0)
                          )}
                        </td>
                        <td className="py-2 text-right">
                          {formatCurrency(
                            filteredUnitStatements.reduce((sum, item) => sum + item.balance, 0)
                          )}
                        </td>
                        <td className="py-2 text-right">100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default FinancialReports;
