import { MotionCard } from "@/components/motion/motion-card";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader } from "@/components/ui/card";
import { monthlyData } from "@/data/staticData";
import { ALL_CATEGORIES, getCategory } from "@/lib/category";
import { formatRupiah } from "@/lib/currency";
import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function RecentTransactionsCard({ month }: { month: number }) {
  return (
    <MotionCard
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mt-5"
    >
      <CardHeader className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold">Transactions this month</h2>
          <p className="text-sm text-muted-foreground">
            Latest transactions this month
          </p>
        </div>
        <Button variant={"ghost"} render={<Link to="/transactions" />}>
          View all transactions <ArrowRight />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {monthlyData[month].transactions.slice(0, 3).map((t) => {
            const category = getCategory(t.categoryId);
            const Icon = category?.icon;

            return (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-muted p-2 rounded-md">
                    {Icon && (
                      <Icon className={cn("h-5 w-5", category.textColor)} />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-md">{t.name}</p>
                    <p className="text-sm-text-muted-foreground">
                      {t.date} • {t.description}
                    </p>
                  </div>
                </div>
                <div className="text-end">
                  <p
                    className={cn(
                      ALL_CATEGORIES.some(
                        (c) => c.type === "income" && c.id === t.categoryId,
                      )
                        ? "text-income-deep"
                        : "text-expense-deep",
                      "font-semibold text-md",
                    )}
                  >
                    {ALL_CATEGORIES.some(
                      (c) => c.type === "income" && c.id === t.categoryId,
                    )
                      ? `+${formatRupiah(t.amount)}`
                      : `-${formatRupiah(t.amount)}`}
                  </p>
                  <p className="text-muted-foreground text-sm">{t.status}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </MotionCard>
  );
}

export default RecentTransactionsCard;
