/**
 * NEXA Financial Engine — Domain Types
 * Strict TypeScript types for all financial computations.
 */

export interface FinancialState {
  cash: number;
  monthlyIncome: number;
  monthlyExpense: number;
  totalDebt: number;
  liquidSavings: number;
  investments: number;
  creditScore: number;
}

export interface BusinessFinancialState extends FinancialState {
  monthlyRevenue: number;
  monthlyOperatingCosts: number;
  inventoryValue: number;
  topCustomerRevenuePercentage: number;
}

export type ResilienceGrade = 'EXCELLENT' | 'STABLE' | 'VULNERABLE' | 'CRITICAL';

export interface ResilienceMetrics {
  score: number;
  grade: ResilienceGrade;
  runwayDays: number;
  debtToIncomeRatio: number;
  savingsRate: number;
  discretionarySurplus: number;
}

export interface SimulationResult {
  baseState: FinancialState;
  simulatedState: FinancialState;
  baseMetrics: ResilienceMetrics;
  simulatedMetrics: ResilienceMetrics;
  resilienceDelta: number;
  runwayDeltaDays: number;
  status: 'SAFE' | 'WARNING' | 'CRITICAL';
  consequenceVector: string[];
}

export interface DominoCascadeNode {
  stepIndex: number;
  label: string;
  metricChanged: string;
  previousValue: string | number;
  newValue: string | number;
  impactSeverity: 'low' | 'medium' | 'high' | 'critical';
  systemMessage: string;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDateIso: string;
  monthlyAllocation: number;
  priority: 1 | 2 | 3;
}

export interface GoalImpact {
  goalId: string;
  goalTitle: string;
  originalCompletionDate: string;
  projectedCompletionDate: string;
  delayInDays: number;
  isFeasible: boolean;
}
