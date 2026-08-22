import type { Goal, GoalImpact } from './types';

/**
 * Evaluates goal degradation under reduced cash flow conditions.
 *
 * For each goal, calculates:
 * - Original completion date (using current monthly allocation).
 * - Projected completion date (reduced allocation after transaction impact).
 * - Delay in days.
 * - Feasibility flag (whether the goal remains achievable before its deadline).
 *
 * @param goals - Array of active financial goals.
 * @param transactionAmount - The cash impact from a recent or simulated transaction.
 * @param netSurplus - Current net monthly surplus (income - expenses).
 * @returns Array of GoalImpact with delay and feasibility data.
 */
export function evaluateGoalDegradation(
  goals: Goal[],
  transactionAmount: number,
  netSurplus: number
): GoalImpact[] {
  // Allocation reduction factor based on how much surplus was consumed
  const reductionRatio = netSurplus > 0
    ? Math.min(1, Math.abs(transactionAmount) / (netSurplus * 3))
    : 1;

  return goals.map((goal) => {
    const originalRemaining = Math.max(0, goal.targetAmount - goal.currentAmount);
    const effectiveAllocation = Math.max(0, goal.monthlyAllocation * (1 - reductionRatio));

    const originalMonths = goal.monthlyAllocation > 0
      ? Math.ceil(originalRemaining / goal.monthlyAllocation)
      : 999;
    const projectedMonths = effectiveAllocation > 0
      ? Math.ceil(originalRemaining / effectiveAllocation)
      : 999;

    const originalCompletion = new Date();
    originalCompletion.setMonth(originalCompletion.getMonth() + originalMonths);

    const projectedCompletion = new Date();
    projectedCompletion.setMonth(projectedCompletion.getMonth() + projectedMonths);

    const delayMs = projectedCompletion.getTime() - originalCompletion.getTime();
    const delayInDays = Math.max(0, Math.ceil(delayMs / (1000 * 60 * 60 * 24)));

    const deadline = new Date(goal.targetDateIso);
    const isFeasible = projectedCompletion <= deadline;

    return {
      goalId: goal.id,
      goalTitle: goal.title,
      originalCompletionDate: originalCompletion.toISOString().split('T')[0],
      projectedCompletionDate: projectedCompletion.toISOString().split('T')[0],
      delayInDays,
      isFeasible,
    };
  });
}
