export const isDangerZone = (budgetCapPct: number) => budgetCapPct >= 75;
export const isWarningZone = (budgetCapPct: number) => budgetCapPct < 75 && budgetCapPct >= 50;
export const isSafeZone = (budgetCapPct: number) => budgetCapPct < 50;
