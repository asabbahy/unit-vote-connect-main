
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BudgetCreation } from './BudgetCreation';
import { Calculator } from 'lucide-react';
import { Budget as FinancialBudget } from '../../models/financial';

interface BudgetTabProps {
  onSaveBudget?: (budget: FinancialBudget) => void;
  currentYear: number;
}

export const BudgetTab: React.FC<BudgetTabProps> = ({ onSaveBudget = () => {}, currentYear }) => {
  // Create a handler for the budget save action
  const handleSaveBudget = (budget: FinancialBudget) => {
    onSaveBudget(budget);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-terracotta" />
          Budget Planning
        </CardTitle>
        <CardDescription>
          Create and manage annual community budgets
        </CardDescription>
      </CardHeader>
      <CardContent>
        <BudgetCreation 
          currentYear={currentYear} 
          onSave={handleSaveBudget}
        />
      </CardContent>
    </Card>
  );
};
