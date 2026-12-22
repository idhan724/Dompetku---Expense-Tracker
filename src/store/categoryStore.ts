import {
  ALL_CATEGORIES,
  EXPENSE_CATEGORIES,
  type Category,
  type CategoryId,
} from "@/lib/category";
import type { TabFilter } from "@/types";
import { create } from "zustand";

interface CategoryStore {
  categories: Category[];
  tab: TabFilter;
  setTab: (t: TabFilter) => void;
  addCategory: (c: Category) => void;
  activeCategory: CategoryId;
  setActiveCategory: (c: CategoryId) => void;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: ALL_CATEGORIES,
  tab: "expense",
  setTab: (t) => {
    set({ tab: t });
  },
  addCategory: (c) => {
    set((s) => ({ categories: [...s.categories, c] }));
  },

  activeCategory: EXPENSE_CATEGORIES[0].id,
  setActiveCategory: (c) => set({ activeCategory: c }),
}));
