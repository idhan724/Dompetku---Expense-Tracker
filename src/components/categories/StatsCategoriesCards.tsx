import { monthlyData } from "@/data/staticData";
import { useCategoryStore } from "@/store/categoryStore";
import { MotionCard } from "@/components/motion/motion-card";
import { cn } from "cn";
import { Layers, PiggyBank, ShoppingCart, Wallet } from "lucide-react";
import { CardContent } from "../ui/card";
import { useTransactionStore } from "@/store/transactionStore";
import { formatRupiah } from "@/lib/currency";
import { useMonthStore } from "@/store/monthStore";
import { Progress, ProgressValue } from "../ui/progress";
import { isDangerZone, isSafeZone, isWarningZone } from "@/lib/status";

function StatsCategoriesCards() {
  const categories = useCategoryStore((c) => c.categories);
  const transactions = useTransactionStore((t) => t.transactions);
  const currentMonth = useMonthStore((m) => m.currentMonth);

  const selected = monthlyData[currentMonth];

  const monthlyTransactions = transactions.filter((t) =>
    t.date.endsWith(`${selected.month} ${selected.year}`),
  );

  const usedCategoryIds = new Set(monthlyTransactions.map((t) => t.categoryId));

  const incomeCount = categories.filter(
    (c) => c.type === "income" && usedCategoryIds.has(c.id),
  ).length;

  const expenseCount = categories.filter(
    (c) => c.type === "expense" && usedCategoryIds.has(c.id),
  ).length;

  const totalCategories = incomeCount + expenseCount;

  const remainingBudget = selected.budgetCap - selected.spentThisMonth;

  const cards = [
    {
      key: "total" as const,
      label: "TOTAL CATEGORIES",
      amount: totalCategories,
      icon: Layers,
      textColor: "text-yellow-500",
    },
    {
      key: "income" as const,
      label: "INCOME CATEGORIES",
      amount: incomeCount,
      icon: Wallet,
      textColor: "text-income-deep",
    },
    {
      key: "expense" as const,
      label: "EXPENSE CATEGORIES",
      amount: expenseCount,
      icon: ShoppingCart,
      textColor: "text-expense-deep",
    },
    {
      key: "remainingBudget" as const,
      label: "REMAINING BUDGET",
      amount: remainingBudget,
      amountPct: selected.budgetCapPct,
      icon: PiggyBank,
      textColor: "text-primary",
    },
  ];
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map(
        ({ key, label, amount, amountPct, icon: Icon, textColor }, i) => (
          <MotionCard
            key={key}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.25, duration: 0.8, ease: "easeOut" }}
            className={cn("transition-shadow hover:shadow-md")}
          >
            <CardContent className="space-y-7">
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground font-medium">{label}</p>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                  <Icon size={18} className={textColor} />
                </div>
              </div>
              <p className="text-primary text-5xl font-bold md:text-[clamp(1.25rem,2vw,2.25rem)]">
                {key === "remainingBudget" ? formatRupiah(amount) : amount}
              </p>
              {key === "total" && (
                <div className="space-y-2">
                  <div className="flex h-1 rounded-full overflow-hidden">
                    <div
                      className="bg-income h-full transition-all"
                      style={{
                        width: `${(incomeCount / totalCategories) * 100}%`,
                      }}
                    />
                    <div
                      className="bg-expense h-full transition-all"
                      style={{
                        width: `${(expenseCount / totalCategories) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Income {incomeCount}</span>
                    <span>Expense {expenseCount}</span>
                  </div>
                </div>
              )}
              {key === "income" && (
                <p className="text-sm text-muted-foreground">
                  Total This Month:{" "}
                  <span className="font-semibold">
                    {formatRupiah(selected.earnedThisMonth)}
                  </span>
                </p>
              )}
              {key === "expense" && (
                <p className="text-sm text-muted-foreground">
                  Total This Month:{" "}
                  <span className="font-semibold">
                    {formatRupiah(selected.spentThisMonth)}
                  </span>
                </p>
              )}
              {key === "remainingBudget" && (
                <div>
                  <Progress
                    value={amountPct}
                    className="flex-nowrap items-center"
                    indicatorClassName={cn(
                      isDangerZone(amountPct) && "bg-expense-deep",
                      isWarningZone(amountPct) && "bg-warning-deep",
                      isSafeZone(amountPct) && "bg-income-deep",
                    )}
                  >
                    <ProgressValue className="order-2 w-10 text-right text-sm tabular-nums" />
                  </Progress>
                  <p className="text-sm text-muted-foreground">
                    Budget used:{" "}
                    <span
                      className={cn(
                        isDangerZone(amountPct) && "text-expense-deep",
                        isWarningZone(amountPct) && "text-warning-deep",
                        isSafeZone(amountPct) && "text-income-deep",
                      )}
                    >
                      {formatRupiah(selected.spentThisMonth)}
                    </span>
                  </p>
                </div>
              )}
            </CardContent>
          </MotionCard>
        ),
      )}
    </div>
  );
}

export default StatsCategoriesCards;
