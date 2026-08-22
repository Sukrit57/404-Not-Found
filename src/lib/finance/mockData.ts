import type { FinancialState, BusinessFinancialState, Goal } from './types';

export const defaultPersonalState: FinancialState = {
  cash: 48520,
  monthlyIncome: 80000,
  monthlyExpense: 55000,
  totalDebt: 0,
  liquidSavings: 85000,
  investments: 32000,
  creditScore: 742,
};

export const defaultBusinessState: BusinessFinancialState = {
  ...defaultPersonalState,
  monthlyRevenue: 320000,
  monthlyOperatingCosts: 185000,
  inventoryValue: 450000,
  topCustomerRevenuePercentage: 27,
};

export const defaultGoals: Goal[] = [
  {
    id: 'g1',
    title: 'Laptop Fund',
    targetAmount: 120000,
    currentAmount: 48520,
    targetDateIso: '2026-12-31',
    monthlyAllocation: 12000,
    priority: 1,
  },
  {
    id: 'g2',
    title: 'Emergency Fund',
    targetAmount: 200000,
    currentAmount: 85000,
    targetDateIso: '2027-06-30',
    monthlyAllocation: 15000,
    priority: 2,
  },
  {
    id: 'g3',
    title: 'Travel Fund',
    targetAmount: 60000,
    currentAmount: 22000,
    targetDateIso: '2027-03-15',
    monthlyAllocation: 8000,
    priority: 3,
  },
  {
    id: 'g4',
    title: 'Bike Purchase',
    targetAmount: 180000,
    currentAmount: 35000,
    targetDateIso: '2027-09-01',
    monthlyAllocation: 10000,
    priority: 2,
  },
];
