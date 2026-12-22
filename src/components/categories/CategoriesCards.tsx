import { MotionCard } from "@/components/motion/motion-card";
import { monthlyData } from "@/data/staticData";
import { useMonthStore } from "@/store/monthStore";
import { useTransactionStore } from "@/store/transactionStore";
import { CardContent } from "@/components/ui/card";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { isDangerZone, isWarningZone } from "@/lib/status";
import { formatRupiah } from "@/lib/currency";
import type { Category } from "@/lib/category";

function CategoriesCards({
  filteredCategories,
}: {
  filteredCategories: Category[];
}) {
  const currentMonth = useMonthStore((m) => m.currentMonth);
  const selected = monthlyData[currentMonth];
  const transactions = useTransactionStore((t) => t.transactions);

  const monthlyTransactions = transactions.filter((t) =>
    t.date.endsWith(`${selected.month} ${selected.year}`),
  );
  return filteredCategories.map((c, i) => {
    const isIncome = c.type === "income";
    const list = isIncome
      ? selected.incomeCategories
      : selected.expenseCategories;
    const amount = list.find((l) => l.id === c.id)?.amount ?? 0;

    const base = isIncome
      ? list.reduce((acc, l) => acc + l.amount, 0)
      : selected.budgetCap;
    const pct = (amount / base) * 100;
    const count = monthlyTransactions.filter(
      (m) => m.categoryId === c.id,
    ).length;

    const barColor = isIncome
      ? "bg-income-deep"
      : isDangerZone(pct)
        ? "bg-expense-deep"
        : isWarningZone(pct)
          ? "bg-warning-deep"
          : "bg-income-deep";
    return (
      <MotionCard
        key={c.id}
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.25, duration: 0.8, ease: "easeOut" }}
        className="divide-y"
      >
        <CardContent>
          <div className="flex items-center gap-3">
            <div className="rounded-md p-2 bg-muted">
              {<c.icon className={c.textColor} />}
            </div>
            <div className="w-[300px]">
              <h2 className="font-semibold text-sm md:text-base">
                {c.shortLabel}
              </h2>
              <p className="text-muted-foreground text-xs md:text-base">
                {count} Transactions this month
              </p>
            </div>

            <Progress
              value={pct}
              className="w-full"
              indicatorClassName={barColor}
            >
              <ProgressLabel>
                {formatRupiah(amount)}{" "}
                <span className="text-muted-foreground text-xs">
                  of {formatRupiah(base)}
                </span>
              </ProgressLabel>
              <ProgressValue />
            </Progress>
          </div>
        </CardContent>
      </MotionCard>
    );
  });
}

export default CategoriesCards;
