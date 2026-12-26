import CategoriesCards from "@/components/categories/CategoriesCards";
import StatsCategoriesCards from "@/components/categories/StatsCategoriesCards";
import EmptyTransactionsState from "@/components/shared/EmptyTransactionsState";
import MonthSlider from "@/components/shared/MonthSlider";
import TabsFilter from "@/components/shared/TabsFilter";
import { Skeleton } from "@/components/ui/skeleton";
import { monthlyData } from "@/data/staticData";
import { useCategoryStore } from "@/store/categoryStore";
import { useMonthStore } from "@/store/monthStore";
import { useTransactionStore } from "@/store/transactionStore";

function Categories() {
  const currentMonth = useMonthStore((m) => m.currentMonth);
  const tab = useCategoryStore((c) => c.tab);
  const setTab = useCategoryStore((c) => c.setTab);
  const categories = useCategoryStore((c) => c.categories);
  const transactions = useTransactionStore((t) => t.transactions);
  const isFetching = useTransactionStore((t) => t.isFetching);

  const selected = monthlyData[currentMonth];

  const monthlyTransactions = transactions.filter((t) =>
    t.date.endsWith(`${selected.month} ${selected.year}`),
  );

  const usedCategoryIds = new Set(monthlyTransactions.map((t) => t.categoryId));

  const filteredCategories = categories.filter(
    (c) => usedCategoryIds.has(c.id) && (tab === "all" || c.type === tab),
  );

  const setCurrentMonth = useMonthStore((m) => m.setCurrentMonth);
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <section>
          <h1 className="font-bold text-2xl md:text-3xl">
            Categories and Budgets
          </h1>
          <p className="text-muted-foreground text-xs md:text-sm">
            Organize your income and expense categories.
          </p>
        </section>
        <MonthSlider value={currentMonth} onChange={setCurrentMonth} />
      </div>

      {isFetching ? (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-[188px]" />
          ))}
        </div>
      ) : (
        <StatsCategoriesCards />
      )}

      <TabsFilter value={tab} onChange={setTab} />
      {isFetching ? (
        [...Array(4)].map((_, i) => <Skeleton key={i} className="h-[104px]" />)
      ) : filteredCategories.length === 0 ? (
        <EmptyTransactionsState />
      ) : (
        <CategoriesCards filteredCategories={filteredCategories} />
      )}
    </div>
  );
}

export default Categories;
