import type { FinancialState, Goal, DominoCascadeNode } from '../finance/types';
import { calculateResilienceMetrics, calculateEmergencyRunway } from '../finance/resilience';

/**
 * Formats a number as Rs. currency string.
 */
function formatRs(n: number): string {
  return `Rs. ${Math.abs(Math.round(n)).toLocaleString()}`;
}

/**
 * Calculates the projected completion date for a goal given a remaining amount and monthly allocation.
 */
function projectedCompletion(current: number, target: number, monthlyAllocation: number): Date {
  const remaining = Math.max(0, target - current);
  if (monthlyAllocation <= 0) return new Date('2099-12-31');
  const monthsNeeded = Math.ceil(remaining / monthlyAllocation);
  const d = new Date();
  d.setMonth(d.getMonth() + monthsNeeded);
  return d;
}

/**
 * Determines impact severity based on resilience score delta.
 */
function severity(
  fromScore: number,
  toScore: number
): 'low' | 'medium' | 'high' | 'critical' {
  const delta = fromScore - toScore;
  if (delta > 20) return 'critical';
  if (delta > 12) return 'high';
  if (delta > 5) return 'medium';
  return 'low';
}

/**
 * Builds the cascading Money Domino chain for a purchase.
 *
 * Traces four impact tiers:
 *   Node 1 → Immediate cash reduction
 *   Node 2 → Emergency runway compression
 *   Node 3 → Resilience score decay
 *   Node 4 → Goal displacement (delayed targets)
 *
 * @param state - Current financial state.
 * @param goals - Active financial goals.
 * @param purchaseAmount - The purchase to evaluate.
 * @returns Ordered array of DominoCascadeNode forming the impact chain.
 */
export function calculateMoneyDominoCascade(
  state: FinancialState,
  goals: Goal[],
  purchaseAmount: number
): DominoCascadeNode[] {
  const nodes: DominoCascadeNode[] = [];
  const preMetrics = calculateResilienceMetrics(state);

  // --- Node 1: Cash Reduction ---
  const postCash = Math.max(0, state.cash - purchaseAmount);
  nodes.push({
    stepIndex: 1,
    label: 'Immediate Cash Reduction',
    metricChanged: 'cash',
    previousValue: formatRs(state.cash),
    newValue: formatRs(postCash),
    impactSeverity: purchaseAmount > state.cash * 0.5 ? 'high' : 'medium',
    systemMessage: `Purchase of ${formatRs(purchaseAmount)} reduces available cash.`,
  });

  // --- Node 2: Runway Compression ---
  const preRunway = preMetrics.runwayDays;
  const postRunway = calculateEmergencyRunway(postCash, state.monthlyExpense);
  nodes.push({
    stepIndex: 2,
    label: 'Emergency Runway Compression',
    metricChanged: 'runwayDays',
    previousValue: `${preRunway} days`,
    newValue: `${postRunway} days`,
    impactSeverity: postRunway < 14 ? 'critical' : postRunway < 30 ? 'high' : 'medium',
    systemMessage: `Emergency buffer compressed from ${preRunway} to ${postRunway} days.`,
  });

  // --- Node 3: Resilience Score Decay ---
  const simulatedState = { ...state, cash: postCash };
  const postMetrics = calculateResilienceMetrics(simulatedState);
  const scoreDelta = postMetrics.score - preMetrics.score;

  nodes.push({
    stepIndex: 3,
    label: 'Resilience Score Decay',
    metricChanged: 'resilienceScore',
    previousValue: `${preMetrics.score}/100`,
    newValue: `${postMetrics.score}/100`,
    impactSeverity: severity(preMetrics.score, postMetrics.score),
    systemMessage: `Resilience score ${scoreDelta > 0 ? 'improves' : 'drops'} from ${preMetrics.score} to ${postMetrics.score} (${scoreDelta > 0 ? '+' : ''}${scoreDelta}).`,
  });

  // --- Node 4: Goal Displacement ---
  let maxDelay = 0;

  goals.forEach((goal) => {
    const originalDate = projectedCompletion(goal.currentAmount, goal.targetAmount, goal.monthlyAllocation);
    // Redistribute allocation proportionally if cash is depleted
    const effectiveAllocation = postCash <= 0
      ? Math.max(0, goal.monthlyAllocation * 0.5)
      : goal.monthlyAllocation;
    const projectedDate = projectedCompletion(goal.currentAmount, goal.targetAmount, effectiveAllocation);
    const delayMs = projectedDate.getTime() - originalDate.getTime();
    const delayDays = Math.max(0, Math.ceil(delayMs / (1000 * 60 * 60 * 24)));

    if (delayDays > maxDelay) maxDelay = delayDays;
  });

  if (maxDelay > 0) {
    nodes.push({
      stepIndex: 4,
      label: 'Goal Target Displacement',
      metricChanged: 'goalTimelines',
      previousValue: 'On track',
      newValue: `Delayed ${maxDelay} days`,
      impactSeverity: maxDelay > 60 ? 'critical' : maxDelay > 30 ? 'high' : 'medium',
      systemMessage: `Longest goal delay: ${maxDelay} days. Goals competing for reduced surplus.`,
    });
  }

  return nodes;
}
