
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusIcon, Trash2, Calculator, DollarSign } from 'lucide-react';
import { Budget as CommunityBudget } from '../../models/community';
import { Budget as FinancialBudget } from '../../models/financial';

interface BudgetCreationProps {
  currentYear: number;
  onSave: (budget: FinancialBudget | CommunityBudget) => void;
}

interface BudgetCategory {
  name: string;
  amount: number;
}

export const BudgetCreation: React.FC<BudgetCreationProps> = ({ 
  currentYear,
  onSave 
}) => {
  const [year, setYear] = useState<number>(currentYear);
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [categories, setCategories] = useState<BudgetCategory[]>([
    { name: "Maintenance", amount: 0 },
    { name: "Utilities", amount: 0 },
    { name: "Insurance", amount: 0 },
  ]);
  
  const handleAddCategory = () => {
    setCategories([...categories, { name: "", amount: 0 }]);
  };
  
  const handleRemoveCategory = (index: number) => {
    const newCategories = [...categories];
    newCategories.splice(index, 1);
    setCategories(newCategories);
    recalculateTotal(newCategories);
  };
  
  const handleCategoryChange = (index: number, field: 'name' | 'amount', value: string | number) => {
    const newCategories = [...categories];
    if (field === 'name') {
      newCategories[index].name = value as string;
    } else {
      newCategories[index].amount = Number(value);
    }
    setCategories(newCategories);
    
    if (field === 'amount') {
      recalculateTotal(newCategories);
    }
  };
  
  const recalculateTotal = (cats: BudgetCategory[]) => {
    const sum = cats.reduce((total, category) => total + category.amount, 0);
    setTotalAmount(sum);
  };
  
  const handleSubmit = () => {
    // Generate unique ID (in a real app, this would be done by the backend)
    const id = `budget-${Date.now()}`;
    
    // Create a Financial Budget object
    const financialBudget: FinancialBudget = {
      id: id,
      fiscal_year: year,
      account_code: '', // This would need to be set based on actual account code
      budgeted_amount: totalAmount,
      approved: false,
      created_by: '', // This would need to be set based on current user
      community_id: '', // This would need to be set based on current community
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    onSave(financialBudget);
    
    // Reset form
    setCategories([
      { name: "Maintenance", amount: 0 },
      { name: "Utilities", amount: 0 },
      { name: "Insurance", amount: 0 },
    ]);
    setTotalAmount(0);
  };
  
  const years = Array.from({ length: 5 }, (_, i) => currentYear + i);
  
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="budget-year">Budget Year</Label>
          <Select 
            value={year.toString()} 
            onValueChange={(value) => setYear(parseInt(value))}
          >
            <SelectTrigger id="budget-year">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium">Budget Categories</h3>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleAddCategory}
            className="flex items-center gap-1"
          >
            <PlusIcon className="h-4 w-4" />
            Add Category
          </Button>
        </div>
        
        <div className="space-y-3">
          {categories.map((category, index) => (
            <div key={index} className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-5">
                <Input
                  placeholder="Category Name"
                  value={category.name}
                  onChange={(e) => handleCategoryChange(index, 'name', e.target.value)}
                />
              </div>
              <div className="col-span-5 relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  $
                </span>
                <Input
                  type="number"
                  min="0"
                  className="pl-8"
                  value={category.amount}
                  onChange={(e) => handleCategoryChange(index, 'amount', e.target.value)}
                />
              </div>
              <div className="col-span-2 flex justify-end">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleRemoveCategory(index)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t">
          <div className="font-medium">Total Budget:</div>
          <div className="text-2xl font-bold flex items-center">
            <DollarSign className="h-5 w-5 mr-1" />
            {totalAmount.toLocaleString()}
          </div>
        </div>
      </div>
      
      <div className="flex justify-end">
        <Button 
          className="bg-terracotta hover:bg-terracotta/90"
          onClick={handleSubmit}
          disabled={totalAmount === 0 || categories.some(cat => cat.name.trim() === '')}
        >
          <Calculator className="h-4 w-4 mr-2" />
          Create Budget
        </Button>
      </div>
    </div>
  );
};
