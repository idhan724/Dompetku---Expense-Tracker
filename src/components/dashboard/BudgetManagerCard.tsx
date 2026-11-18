import { CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { monthlyData } from "@/data/staticData";
import { formatRupiah } from "@/lib/currency";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { isDangerZone, isSafeZone, isWarningZone } from "@/lib/status";
import { MotionCard } from "@/components/motion/motion-card";

function BudgetManagerCard({ month }: { month: number }) {
  const budgetCap = monthlyData[month].budgetCap;
  const budgetCapPct = monthlyData[month].budgetCapPct;
  const spentThisMonth = monthlyData[month].spentThisMonth;
  const expenseCategories = monthlyData[month].expenseCategories;

  return (
    <MotionCard
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{duration: 0.8, ease: "easeOut"}}
      className="lg:col-span-1"
    >
        <CardHeader>
          <h2 className="text-lg font-bold">Budget Manager</h2>
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm text-muted-foreground">
              Track your Monthly expenses
            </p>
            <Badge
              className={cn(
                isDangerZone(budgetCapPct) &&
                  "bg-expense-light text-expense-deep",
                isWarningZone(budgetCapPct) && "bg-warning-light text-warning-deep",
                isSafeZone(budgetCapPct) && "bg-income-light text-income-deep",
              )}
            >
              <div
                className={cn(
                  "h-3 w-3 rounded-full",
                  isDangerZone(budgetCapPct) && "bg-expense-deep",
                  isWarningZone(budgetCapPct) && "bg-warning-deep",
                  isSafeZone(budgetCapPct) && "bg-income-deep",
                )}
              />
              {isDangerZone(budgetCapPct) && <p>Danger Zone</p>}
              {isWarningZone(budgetCapPct) && <p>Warning Zone</p>}
              {isSafeZone(budgetCapPct) && <p>Safe Zone</p>}
            </Badge>
          </div>
          <div className="flex flex-col gap-2 bg-muted rounded-md p-3">
            <div className="flex items-center justify-between ">
              <div className="space-y-1">
                <p className="text-md font-semibold">Budget Cap</p>
                <p>{formatRupiah(budgetCap)}</p>
              </div>
              <div className="space-y-1 text-end">
                <p className="text-md font-semibold">Remaining Budget</p>
                <p
                  className={cn(
                    isDangerZone(budgetCapPct) && "text-expense-deep",
                    isWarningZone(budgetCapPct) && "text-warning-deep",
                    isSafeZone(budgetCapPct) && "text-income-deep",
                  )}
                >
                  {formatRupiah(
                    budgetCap - spentThisMonth,
                  )}
                </p>
              </div>
            </div>
            <Progress value={budgetCapPct}>
              <ProgressLabel>
                Budget used:{" "}
                <span
                  className={cn(
                    isDangerZone(budgetCapPct) && "text-expense-deep",
                    isWarningZone(budgetCapPct) && "text-warning-deep",
                    isSafeZone(budgetCapPct) && "text-income-deep",
                  )}
                >
                  {formatRupiah(spentThisMonth)}
                </span>
              </ProgressLabel>
              <ProgressValue />
            </Progress>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
            <p>Category</p>
            <p>Expenses</p>
          </div>
          <div className="space-y-3">
            {expenseCategories.map((category) => (
              <div key={category.id} className="flex items-center gap-3">
                <div className="bg-muted p-2 rounded-md">
                  <category.icon className={cn("h-5 w-5", category.textColor)} />
                </div>
                <Progress
                  value={(category.amount / budgetCap) * 100}
                  className="flex-1 justify-between"
                  indicatorClassName={category.bgColor}
                >
                  <ProgressLabel>{category.label}</ProgressLabel>
                  <p>{formatRupiah(category.amount)}</p>
                </Progress>
              </div>
            ))}
          </div>
        </CardContent>
    </MotionCard>
  );
}

export default BudgetManagerCard;
