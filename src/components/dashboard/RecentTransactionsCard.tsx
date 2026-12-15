import { MotionCard } from "@/components/motion/motion-card";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader } from "@/components/ui/card";
import { getCategory } from "@/lib/category";
import { formatRupiah } from "@/lib/currency";
import { useTransactionStore } from "@/store/transactionStore";
import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function RecentTransactionsCard({ month }: { month: string }) {
  const transactions = useTransactionStore((t) => t.transactions);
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
          {transactions
            .filter((f) => {
              const [, m] = f.date.split(" ")
              return m === month
            })
            .slice(0, 3)
            .map((t) => {
              const category = getCategory(t.categoryId);
              const Icon = category?.icon;
              const isIncome = category?.type === "income";

              return (
                <div key={t.id} className="flex items-center justify-between">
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
                        isIncome ? "text-income-deep" : "text-expense-deep",
                        "font-semibold text-md",
                      )}
                    >
                      {isIncome ? "+" : "-"}
                      {formatRupiah(t.amount)}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {t.paymentMethod}
                    </p>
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
