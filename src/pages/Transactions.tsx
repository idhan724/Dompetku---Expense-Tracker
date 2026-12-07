import AddTransactionButton from "@/components/transactions/AddTransactionButton";
import SearchInput from "@/components/transactions/SearchInput";
import SelectCategory from "@/components/transactions/SelectCategory";
import TabsFilter from "@/components/transactions/TabsFilter";
import TransactionCards from "@/components/transactions/TransactionCards";
import { monthlyData } from "@/data/staticData";
import { getCategory } from "@/lib/category";
import type { Transaction } from "@/types";
import { useState } from "react";

function Transactions() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Category");
  const [tab, setTab] = useState("All");

  const filtered = monthlyData
    .flatMap((t) => t.transactions)
    .filter((f) => {
      const nameMatch = f.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const categoryMatch =
        f.categoryId === category || category === "All Category";
      const categoryType = getCategory(f.categoryId)?.type;
      const tabMatch =
        tab === "All" ||
        (tab === "Income" && categoryType === "income") ||
        (tab === "Expense" && categoryType === "expense");
      return nameMatch && categoryMatch && tabMatch;
    });

  const grouped = filtered.reduce<Record<string, Transaction[]>>((acc, t) => {
    (acc[t.date] ??= []).push(t);
    return acc;
  }, {});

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
          <SearchInput
            value={search}
            onChange={setSearch}
            resultCount={filtered.length}
          />
          <SelectCategory value={category} onChange={setCategory} />
        </div>
        <TabsFilter value={tab} onChange={setTab} />
      </section>

      <>
        {dates.length === 0 ? (
          <p>There's no transaction</p>
        ) : (
          <TransactionCards dates={dates} grouped={grouped} />
        )}
      </>
    </div>
  );
}

export default Transactions;
