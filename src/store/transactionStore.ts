import { monthlyData } from "@/data/staticData";
import { getCategory, type CategoryId } from "@/lib/category";
import { type Transaction, type TransactionsTabs } from "@/types";
import { create } from "zustand";

interface FilterTransactions {
  search: string;
  tabs: TransactionsTabs;
  category: CategoryId;
}

const defaultFilterTransactions: FilterTransactions = {
  search: "",
  tabs: "All",
  category: "All Category",
};

interface TransactionStore {
  transactions: Transaction[];
  filters: FilterTransactions;
  isFetching: boolean;
  error: string | null;
  fetchTransactions: () => Promise<void>;
  setFilter: (filter: Partial<FilterTransactions>) => void;
  addTransaction: (t: Transaction) => void;
  getFilteredTransactions: () => Transaction[];
}

export const useTransactionStore = create<TransactionStore>((set, get) => ({
  transactions: [],
  filters: defaultFilterTransactions,
  isFetching: false,
  error: null,

  fetchTransactions: async () => {
    set({ isFetching: true, error: null });
    await new Promise((r) => setTimeout(r, 2000));
    set({
      transactions: monthlyData.flatMap((t) => t.transactions),
      isFetching: false,
    });
  },

  addTransaction: (t) => set((s) => ({ transactions: [t, ...s.transactions] })),
  setFilter: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
  getFilteredTransactions: () => {
    const { transactions, filters } = get();

    return transactions.filter((t) => {
      if (!t.name.toLowerCase().includes(filters.search.trim().toLowerCase()))
        return false;

      if (filters.tabs !== "All") {
        const categoryType = getCategory(t.categoryId)?.type;
        if (categoryType !== filters.tabs.toLowerCase()) return false;
      }

      if (
        t.categoryId !== filters.category &&
        filters.category !== "All Category"
      )
        return false;

      return true;
    });
  },
}));
