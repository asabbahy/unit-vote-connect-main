
import { Budget, BudgetVsActualItem, UnitExpenseAllocation } from '../../models/financial';

// Budgets - using mock data for now
export async function getBudgets(fiscalYear?: number, communityId?: string): Promise<Budget[]> {
  return []; // For now, return empty array until database tables are created
}

export async function createBudget(budget: Partial<Budget>): Promise<Budget> {
  // Mock implementation
  const newBudget: Budget = {
    id: Math.random().toString(),
    fiscal_year: budget.fiscal_year || new Date().getFullYear(),
    account_code: budget.account_code || '',
    budgeted_amount: budget.budgeted_amount || 0,
    approved: budget.approved || false,
    approval_date: budget.approval_date,
    created_by: budget.created_by || '',
    community_id: budget.community_id || '',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  return newBudget;
}

export async function approveBudget(budgetId: string, approvalDate: string): Promise<Budget> {
  // Mock implementation
  return {
    id: budgetId,
    fiscal_year: new Date().getFullYear(),
    account_code: '',
    budgeted_amount: 0,
    approved: true,
    approval_date: approvalDate,
    created_by: '',
    community_id: '',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
}

// Unit Expense Allocations
export async function getUnitExpenseAllocations(
  unitId?: string,
  period?: string
): Promise<UnitExpenseAllocation[]> {
  return []; // For now, return empty array until database tables are created
}

export async function createUnitExpenseAllocation(
  allocation: Partial<UnitExpenseAllocation>
): Promise<UnitExpenseAllocation> {
  // Mock implementation
  const newAllocation: UnitExpenseAllocation = {
    id: Math.random().toString(),
    unit_id: allocation.unit_id || '',
    period: allocation.period || new Date().toISOString(),
    account_code: allocation.account_code || '',
    amount: allocation.amount || 0,
    payment_received: allocation.payment_received || 0,
    balance: allocation.balance || 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  return newAllocation;
}

export async function recordPayment(
  allocationId: string, 
  paymentAmount: number
): Promise<UnitExpenseAllocation> {
  // Mock implementation
  return {
    id: allocationId,
    unit_id: '',
    period: new Date().toISOString(),
    account_code: '',
    amount: 0,
    payment_received: paymentAmount,
    balance: -paymentAmount,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
}

export async function getBudgetVsActual(fiscalYear: number): Promise<BudgetVsActualItem[]> {
  return []; // For now, return empty array until database tables are created
}
