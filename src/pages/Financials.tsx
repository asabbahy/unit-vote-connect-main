
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '../context/AuthContext';
import { useCommunity, Transaction } from '../context/CommunityContext';
import { Download, Wallet, TrendingUp, BarChart3 } from 'lucide-react';

const FinancialsPage = () => {
  const { user } = useAuth();
  const { 
    getUserUnits, 
    getUnitTransactions, 
    getCommunityTransactions,
    getUnitById,
    getLatestBudget,
    community
  } = useCommunity();
  
  const units = getUserUnits();
  const isBoard = user?.role === 'board';
  const communityTransactions = isBoard ? getCommunityTransactions() : [];
  const latestBudget = getLatestBudget();
  
  // Get a specific unit's transactions when needed
  const getUnitData = (unitId: string) => {
    const unit = getUnitById(unitId);
    const transactions = getUnitTransactions(unitId);
    return { unit, transactions };
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  // Render transaction row
  const renderTransactionRow = (transaction: Transaction) => {
    const { unit } = getUnitData(transaction.unitId);
    
    return (
      <tr key={transaction.id} className="border-b last:border-b-0">
        <td className="py-3 px-4">{formatDate(transaction.date)}</td>
        {isBoard && <td className="py-3 px-4">Unit {unit?.number}</td>}
        <td className="py-3 px-4">{transaction.description}</td>
        <td className={`py-3 px-4 text-right font-medium ${transaction.type === 'payment' ? 'text-green-600' : 'text-red-500'}`}>
          ${Math.abs(transaction.amount).toLocaleString()}
        </td>
      </tr>
    );
  };
  
  return (
    <div className="container max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Financials</h1>
      <p className="text-muted-foreground mb-6">
        {isBoard 
          ? 'Manage community finances and monitor budget'
          : 'View your financial statements and transaction history'
        }
      </p>
      
      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-terracotta" />
              {isBoard ? 'Total Budget' : 'Current Balance'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isBoard ? (
              <div className="space-y-2">
                <div className="text-3xl font-bold">${community?.budget.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">
                  Annual budget for {latestBudget?.year}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {units.map(unit => (
                  <div key={unit.id} className="flex justify-between items-center">
                    <span>Unit {unit.number}:</span>
                    <span className={unit.balance >= 0 ? 'balance-positive' : 'balance-negative'}>
                      ${Math.abs(unit.balance).toLocaleString()}
                      {unit.balance >= 0 ? ' Credit' : ' Due'}
                    </span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total:</span>
                    <span className={units.reduce((sum, unit) => sum + unit.balance, 0) >= 0 ? 'balance-positive' : 'balance-negative'}>
                      ${Math.abs(units.reduce((sum, unit) => sum + unit.balance, 0)).toLocaleString()}
                      {units.reduce((sum, unit) => sum + unit.balance, 0) >= 0 ? ' Credit' : ' Due'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-terracotta" />
              {isBoard ? 'Budget vs. Actual' : 'Payment Summary'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isBoard ? (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Budget:</span>
                  <span className="font-medium">${community?.budget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Spent:</span>
                  <span className="font-medium">${community?.actualSpent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Remaining:</span>
                  <span className="font-medium text-green-600">
                    ${(community?.budget - community?.actualSpent).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>% Used:</span>
                  <span className="font-medium">
                    {((community?.actualSpent / community?.budget) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Last Payment:</span>
                  <span className="font-medium">$450 on Apr 3, 2025</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Next Due Date:</span>
                  <span className="font-medium">May 1, 2025</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Payment Method:</span>
                  <span className="font-medium">Bank Transfer</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        {isBoard && (
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-terracotta" />
                Collections
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Total Due:</span>
                  <span className="font-medium">${(community?.outstandingDues + 20000).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Collected:</span>
                  <span className="font-medium text-green-600">$20,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Outstanding:</span>
                  <span className="font-medium text-red-500">${community?.outstandingDues.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Collection Rate:</span>
                  <span className="font-medium">
                    {(20000 / (community?.outstandingDues + 20000) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      
      {/* Transactions Section */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">
          {isBoard ? 'Community Transactions' : 'Your Transactions'}
        </h2>
        
        {isBoard ? (
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>All financial transactions for the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Unit</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {communityTransactions
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map(renderTransactionRow)}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue={units[0]?.id}>
            <TabsList className="mb-4">
              {units.map(unit => (
                <TabsTrigger key={unit.id} value={unit.id}>
                  Unit {unit.number}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {units.map(unit => {
              const { transactions } = getUnitData(unit.id);
              
              return (
                <TabsContent key={unit.id} value={unit.id}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Unit {unit.number} - Statement</CardTitle>
                      <CardDescription>
                        Current Balance: 
                        <span className={unit.balance >= 0 ? ' text-green-600' : ' text-red-500'}>
                          {' '}${Math.abs(unit.balance).toLocaleString()}
                          {unit.balance >= 0 ? ' Credit' : ' Due'}
                        </span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-end mb-4">
                        <Button variant="outline" className="flex items-center gap-2">
                          <Download className="h-4 w-4" />
                          Export
                        </Button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-muted text-muted-foreground">
                            <tr>
                              <th className="py-3 px-4">Date</th>
                              <th className="py-3 px-4">Description</th>
                              <th className="py-3 px-4 text-right">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {transactions
                              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                              .map(transaction => (
                                <tr key={transaction.id} className="border-b last:border-b-0">
                                  <td className="py-3 px-4">{formatDate(transaction.date)}</td>
                                  <td className="py-3 px-4">{transaction.description}</td>
                                  <td className={`py-3 px-4 text-right font-medium ${transaction.type === 'payment' ? 'text-green-600' : 'text-red-500'}`}>
                                    ${Math.abs(transaction.amount).toLocaleString()}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        )}
      </div>
      
      {/* Budget Breakdown Section for Board */}
      {isBoard && latestBudget && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Budget Breakdown</h2>
          <Card>
            <CardHeader>
              <CardTitle>{latestBudget.year} Budget</CardTitle>
              <CardDescription>
                Status: <span className="capitalize">{latestBudget.status}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {latestBudget.categories.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{category.name}</span>
                      <span>${category.amount.toLocaleString()}</span>
                    </div>
                    <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="absolute h-full bg-terracotta rounded-full"
                        style={{ width: `${(category.amount / latestBudget.totalAmount) * 100}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground text-right">
                      {((category.amount / latestBudget.totalAmount) * 100).toFixed(1)}% of budget
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default FinancialsPage;
