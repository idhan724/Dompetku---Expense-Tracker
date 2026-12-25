import AddTransactionButton from "@/components/shared/AddTransactionButton";
import SearchInput from "@/components/transactions/SearchInput";
import SelectCategory from "@/components/transactions/SelectCategory";
import TabsFilter from "@/components/shared/TabsFilter";
import TransactionCards from "@/components/transactions/TransactionCards";
import { Skeleton } from "@/components/ui/skeleton";
import { useTransactionStore } from "@/store/transactionStore";
import type { Transaction } from "@/types";
import { useMemo } from "react";
import EmptyTransactionsState from "@/components/shared/EmptyTransactionsState";

function Transactions() {
  const { transactions } = useTransactionStore();
  const filter = useTransactionStore((t) => t.filters);
  const setFilter = useTransactionStore((t) => t.setFilter)
  const isFetching = useTransactionStore((t) => t.isFetching);

  const filteredTransactions = useTransactionStore(
    (s) => s.getFilteredTransactions,
  );

  const grouped = useMemo(() => {
    return filteredTransactions().reduce<Record<string, Transaction[]>>(
      (acc, t) => {
        (acc[t.date] ??= []).push(t);
        return acc;
      },
      {},
    );
  }, [transactions, filter]);

  const dates = Object.keys(grouped).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime(),
  );
  return (
    <div className="space-y-3">
      <section className="flex justify-between items-center">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl">Transactions</h1>
          <p className="text-muted-foreground text-xs md:text-sm">
            Track, filter and manage every income and expense
          </p>
        </div>
        <AddTransactionButton />
      </section>

      <section className="bg-card flex flex-col lg:flex lg:flex-row justify-between p-3 rounded-xl items-center gap-3">
        <div className="flex flex-col md:flex-row gap-3 items-center">
          <SearchInput />
          <SelectCategory />
        </div>
        <TabsFilter value={filter.tab} onChange={(tab) => setFilter({tab})}/>
      </section>

      <>
        {isFetching ? (
          <section className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-28" />
            ))}
          </section>
        ) : dates.length === 0 ? (
          <EmptyTransactionsState />
        ) : (
          <TransactionCards dates={dates} grouped={grouped} />
        )}
      </>
    </div>
  );
}

export default Transactions;
