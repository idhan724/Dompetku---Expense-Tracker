import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTransactionStore } from "@/store/transactionStore";
import { TRANSACTIONS_TABS, type TransactionsTabs } from "@/types";

function TabsFilter() {
  const filter = useTransactionStore((s) => s.filters);
  const setFilter = useTransactionStore((s) => s.setFilter);
  
  return (
    <Tabs
      value={filter.tabs}
      onValueChange={(v) => setFilter({ tabs: v as TransactionsTabs })}
      className="w-full lg:w-fit max-w-xs md:max-w-none"
    >
      <TabsList className="grid w-full grid-cols-3">
        {TRANSACTIONS_TABS.map((tab) => (
          <TabsTrigger key={tab} value={tab}>
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

export default TabsFilter;
