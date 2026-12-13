import {
  ALL_CATEGORIES,
  EXPENSE_CATEGORIES,
  type Category,
  type CategoryId,
  type typesCategory,
} from "@/lib/category";
import { create } from "zustand";

interface CategoryStore {
  categories: Category[];
  types: typesCategory;
  setType: (t: typesCategory) => void;
  addCategory: (c: Category) => void;
  activeCategory: CategoryId;
  setActiveCategory: (c: CategoryId) => void;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: ALL_CATEGORIES,
  types: "expense",
  setType: (t) => {
    set({ types: t });
  },
  addCategory: (c) => {
    set((s) => ({ categories: [...s.categories, c] }));
  },

  activeCategory: EXPENSE_CATEGORIES[0].id,
  setActiveCategory: (c) => set({ activeCategory: c }),
}));
