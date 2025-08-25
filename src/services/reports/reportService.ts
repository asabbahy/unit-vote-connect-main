
import { TrialBalanceItem, UnitStatementItem } from '../../models/financial';

// Financial Reports - using mock data for now
export async function getTrialBalance(): Promise<TrialBalanceItem[]> {
  return []; // For now, return empty array until database tables are created
}

export async function getUnitStatement(unitId: string, period?: string): Promise<UnitStatementItem[]> {
  return []; // For now, return empty array until database tables are created
}
