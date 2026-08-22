import type { FinancialState, Goal } from '../types';
import { calculateResilienceMetrics, calculateEmergencyRunway } from '../resilience';
import { simulateExpenseImpact } from '../../simulation/whatIf';
import { calculateMoneyDominoCascade } from '../../simulation/domino';
import { projectFinancialFuture } from '../../simulation/future';
import { evaluateGoalDegradation } from '../goals';
import { calculateBusinessHealth, simulateGreenInvestment } from '../business';

// --- Test Data ---

const healthyState: FinancialState = {
  cash: 48520,
  monthlyIncome: 80000,
  monthlyExpense: 55000,
  totalDebt: 0,
  liquidSavings: 85000,
  investments: 32000,
  creditScore: 742,
};

const zeroIncomeState: FinancialState = {
  cash: 10000,
  monthlyIncome: 0,
  monthlyExpense: 30000,
  totalDebt: 50000,
  liquidSavings: 5000,
  investments: 0,
  creditScore: 300,
};

const highDebtState: FinancialState = {
  cash: 25000,
  monthlyIncome: 60000,
  monthlyExpense: 55000,
  totalDebt: 800000,
  liquidSavings: 10000,
  investments: 0,
  creditScore: 520,
};

const testGoals: Goal[] = [
  {
    id: 'g1',
    title: 'Laptop',
    targetAmount: 120000,
    currentAmount: 48520,
    targetDateIso: '2026-12-31',
    monthlyAllocation: 12000,
    priority: 1,
  },
  {
    id: 'g2',
    title: 'Emergency',
    targetAmount: 200000,
    currentAmount: 85000,
    targetDateIso: '2027-06-30',
    monthlyAllocation: 15000,
    priority: 2,
  },
];

// --- Test Results ---

function assert(condition: boolean, msg: string): void {
  if (!condition) {
    console.error(`FAIL: ${msg}`);
    process.exit(1);
  }
  console.log(`PASS: ${msg}`);
}

// 1. Resilience: Healthy state should score well
const healthyMetrics = calculateResilienceMetrics(healthyState);
assert(healthyMetrics.score >= 60, `Healthy state score ${healthyMetrics.score} >= 60`);
assert(healthyMetrics.grade !== 'CRITICAL', `Healthy grade is ${healthyMetrics.grade}, not CRITICAL`);
assert(healthyMetrics.runwayDays > 20, `Healthy runway ${healthyMetrics.runwayDays} > 20 days`);

// 2. Resilience: Zero income should be critical
const zeroMetrics = calculateResilienceMetrics(zeroIncomeState);
assert(zeroMetrics.score < 40, `Zero income score ${zeroMetrics.score} < 40`);
assert(zeroMetrics.grade === 'CRITICAL' || zeroMetrics.grade === 'VULNERABLE', `Zero income grade is ${zeroMetrics.grade}`);

// 3. Emergency runway
const runway30 = calculateEmergencyRunway(30000, 30000);
assert(runway30 === 30, `30k cash / 30k expense = ${runway30} days (expected 30)`);
const runway0 = calculateEmergencyRunway(0, 55000);
assert(runway0 === 0, `Zero cash runway = ${runway0}`);
const runwayInfinite = calculateEmergencyRunway(50000, 0);
assert(runwayInfinite === 999, `Zero expense runway = ${runwayInfinite}`);

// 4. What-If: Small expense should be SAFE
const smallResult = simulateExpenseImpact(healthyState, 2000);
assert(smallResult.status === 'SAFE', `Small expense status is ${smallResult.status}`);
assert(smallResult.resilienceDelta > -5, `Small expense delta ${smallResult.resilienceDelta} > -5`);
assert(smallResult.consequenceVector.length > 0, 'Consequence vector populated');

// 5. What-If: Large expense should be CRITICAL
const largeResult = simulateExpenseImpact(healthyState, 45000);
assert(largeResult.status === 'CRITICAL' || largeResult.status === 'WARNING', `Large expense status is ${largeResult.status}`);
assert(largeResult.simulatedState.cash <= 3520, `Large expense cash ${largeResult.simulatedState.cash} <= 3520`);

// 6. What-If: Extreme purchase beyond cash
const extremeResult = simulateExpenseImpact(healthyState, 200000);
assert(extremeResult.simulatedState.cash === 0, `Extreme purchase cash = ${extremeResult.simulatedState.cash}`);
assert(extremeResult.status === 'CRITICAL', `Extreme purchase status is ${extremeResult.status}`);

// 7. Domino Cascade
const dominoNodes = calculateMoneyDominoCascade(healthyState, testGoals, 35000);
assert(dominoNodes.length >= 3, `Domino cascade has ${dominoNodes.length} nodes`);
assert(dominoNodes[0].metricChanged === 'cash', 'Node 1 is cash');
assert(dominoNodes[1].metricChanged === 'runwayDays', 'Node 2 is runway');
assert(dominoNodes[2].metricChanged === 'resilienceScore', 'Node 3 is resilience');

// 8. Future Projection
const future = projectFinancialFuture(healthyState);
assert(future.today === 48520, `Today cash is ${future.today}`);
assert(future.m12 > future.today, `M12 projection ${future.m12} > today ${future.today}`);

// 9. Goals degradation
const goalImpacts = evaluateGoalDegradation(testGoals, 35000, 25000);
assert(goalImpacts.length === 2, `Goal impacts returned ${goalImpacts.length}`);
assert(goalImpacts[0].goalTitle === 'Laptop', `First goal is ${goalImpacts[0].goalTitle}`);
assert(typeof goalImpacts[0].delayInDays === 'number', 'Delay is a number');

// 10. Business health
const bizState = {
  ...healthyState,
  monthlyRevenue: 320000,
  monthlyOperatingCosts: 185000,
  inventoryValue: 450000,
  topCustomerRevenuePercentage: 27,
};
const bizHealth = calculateBusinessHealth(bizState);
assert(bizHealth.healthScore >= 50, `Business health ${bizHealth.healthScore} >= 50`);

// 11. Green investment simulation
const greenResult = simulateGreenInvestment(bizState, 450000, 18000);
assert(greenResult.paybackMonths === 25, `Solar payback ${greenResult.paybackMonths} months`);
assert(greenResult.roi > 0, `ROI ${greenResult.roi} > 0`);

// 12. High debt should flag risks
const highDebtBiz = {
  ...highDebtState,
  monthlyRevenue: 320000,
  monthlyOperatingCosts: 185000,
  inventoryValue: 450000,
  topCustomerRevenuePercentage: 55,
};
const highDebtHealth = calculateBusinessHealth(highDebtBiz);
assert(highDebtHealth.riskFlags.length >= 2, `High debt has ${highDebtHealth.riskFlags.length} risk flags`);
assert(highDebtHealth.healthScore < 60, `High debt health ${highDebtHealth.healthScore} < 60`);

console.log('\n--- All 12 engine tests passed ---');
