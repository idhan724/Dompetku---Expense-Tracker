import { CardContent } from "@/components/ui/card";
import { getCategory } from "@/lib/category";
import { formatRupiah } from "@/lib/currency";
import { formatDate } from "@/lib/date";
import { type Transaction } from "@/types";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { MotionCard } from "@/components/motion/motion-card";

interface TransactionCardsProps {
  dates: string[];
  grouped: Record<string, Transaction[]>;
}

function TransactionCards({ dates, grouped }: TransactionCardsProps) {
  return dates.map((date, i) => (
    <section key={date} className="space-y-3">
      <h2 className="font-bold text-xl">{formatDate(new Date(date))}</h2>
      <MotionCard
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.25, duration: 0.8, ease: "easeOut" }}
        className="divide-y"
      >
        {grouped[date].map((t, i, arr) => {
          const category = getCategory(t.categoryId);
          const Icon = category?.icon;
          const isLast = i === arr.length - 1;
          const isIncome = category?.type === "income";
          const typeLabel = isIncome ? "Income" : "Expense";
          const typeColor = isIncome
            ? "text-income-deep bg-income-light"
            : "text-expense-deep bg-expense-light";

          return (
            <CardContent key={t.id} className={cn(!isLast && "pb-5")}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-muted p-2 rounded-md">
                    {Icon && (
                      <Icon className={cn("h-8 w-8", category.textColor)} />
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 ">
                      <h3 className="font-semibold text-sm md:text-base lg:text-lg max-w-[200px] sm:max-w-[400px]">
                        {t.name}
                      </h3>
                      <Badge className={cn(typeColor, "xl:block hidden")}>
                        {typeLabel}
                      </Badge>
                      <Badge
                        className={cn(
                          category?.textColor,
                          "bg-muted xl:block hidden",
                        )}
                      >
                        {category?.label}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-xs md:text-base">
                      {t.description}
                    </p>
                  </div>
                </div>
                <div className="text-end">
                  <p
                    className={cn(
                      isIncome ? "text-income-deep" : "text-expense-deep",
                      "font-semibold text-sm md:text-md lg:text-lg",
                    )}
                  >
                    {isIncome
                      ? `+${formatRupiah(t.amount)}`
                      : `-${formatRupiah(t.amount)}`}
                  </p>
                  <p className="text-muted-foreground text-sm">{t.paymentMethod}</p>
                </div>
              </div>
            </CardContent>
          );
        })}
      </MotionCard>
    </section>
  ));
}

export default TransactionCards;
