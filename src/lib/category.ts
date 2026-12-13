import type { RawTransaction } from "@/types";
import {
  Briefcase,
  Car,
  Home,
  Landmark,
  MoreHorizontal,
  TrendingUp,
  Tv,
  Utensils,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type typesCategory = "income" | "expense";

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  textColor: string;
  bgColor: string;
  type: typesCategory;
  isCustom: boolean;
}

export const INCOME_CATEGORIES = [
  {
    id: "Salary" as const,
    label: "Primary Salary & Staking",
    shortLabel: "Salary",
    icon: Landmark,
    textColor: "text-primary",
    bgColor: "bg-primary",
    isCustom: false,
  },
  {
    id: "Freelance" as const,
    label: "Freelance & Retainers",
    shortLabel: "Freelance",
    icon: Briefcase,
    textColor: "text-purple-500",
    bgColor: "bg-purple-500",
    isCustom: false,
  },
  {
    id: "Investment" as const,
    label: "Investment Dividends",
    shortLabel: "Investment",
    icon: TrendingUp,
    textColor: "text-emerald-500",
    bgColor: "bg-emerald-500",
    isCustom: false,
  },
];

export const EXPENSE_CATEGORIES = [
  {
    id: "Housing" as const,
    label: "Housing & Rent",
    shortLabel: "Housing",
    icon: Home,
    textColor: "text-primary",
    bgColor: "bg-primary",
    isCustom: false,
  },
  {
    id: "Groceries" as const,
    label: "Groceries & Dining",
    shortLabel: "Groceries",
    icon: Utensils,
    textColor: "text-green-500",
    bgColor: "bg-green-500",
    isCustom: false,
  },
  {
    id: "Utilities" as const,
    label: "Utilities & Bills",
    shortLabel: "Utilities",
    icon: Zap,
    textColor: "text-yellow-500",
    bgColor: "bg-yellow-500",
    isCustom: false,
  },
  {
    id: "Transport" as const,
    label: "Transportation",
    shortLabel: "Transportation",
    icon: Car,
    textColor: "text-purple-500",
    bgColor: "bg-purple-500",
    isCustom: false,
  },
  {
    id: "Leisure" as const,
    label: "Leisure & Subscriptions",
    shortLabel: "Leisure",
    icon: Tv,
    textColor: "text-indigo-500",
    bgColor: "bg-indigo-500",
    isCustom: false,
  },
  {
    id: "Other" as const,
    label: "Other Outflows",
    shortLabel: "Other",
    icon: MoreHorizontal,
    textColor: "text-emerald-500",
    bgColor: "bg-emerald-500",
    isCustom: false,
  },
];

export interface CategoryAmount<TId extends string = string> {
  id: TId;
  label: string;
  icon: LucideIcon;
  textColor: string;
  bgColor: string;
  amount: number;
  percent: number;
  isCustom?: boolean;
}

export type IncomeCategoryId = (typeof INCOME_CATEGORIES)[number]["id"];
export type ExpenseCategoryId = (typeof EXPENSE_CATEGORIES)[number]["id"];
export type IncomeCategoryIdOrCustom = IncomeCategoryId | (string & {});
export type ExpenseCategoryIdOrCustom = ExpenseCategoryId | (string & {});
export type CategoryId = IncomeCategoryIdOrCustom | ExpenseCategoryIdOrCustom;

export const categoryIcons = [
  { id: "briefcase", Icon: Briefcase },
  { id: "car", Icon: Car },
  { id: "home", Icon: Home },
  { id: "landmark", Icon: Landmark },
  { id: "trending-up", Icon: TrendingUp },
  { id: "tv", Icon: Tv },
  { id: "utensils", Icon: Utensils },
  { id: "zap", Icon: Zap },
  { id: "more-horizontal", Icon: MoreHorizontal },
] as const;

export type CategoryIconId = (typeof categoryIcons)[number]["id"];

export const categoryColors = [
  { id: "primary", textColor: "text-primary", bgColor: "bg-primary" },
  { id: "purple", textColor: "text-purple-500", bgColor: "bg-purple-500" },
  { id: "green", textColor: "text-green-500", bgColor: "bg-green-500" },
  { id: "yellow", textColor: "text-yellow-500", bgColor: "bg-yellow-500" },
  { id: "indigo", textColor: "text-indigo-500", bgColor: "bg-indigo-500" },
  { id: "blue", textColor: "text-emerald-500", bgColor: "bg-emerald-500" },
] as const;

export type CategoryColorId = (typeof categoryColors)[number]["id"];

export function createCustomCategory(
  category: Omit<Category, "id" | "isCustom" | "shortLabel">,
): Category {
  return {
    id: `custom-${crypto.randomUUID()}`,
    shortLabel: category.label
      .toLowerCase()
      .trim()
      .split(/\s+/)[0]
      .replace(/^./, (char) => char.toUpperCase()),
    isCustom: true,
    ...category,
  };
}

export function buildCategoryAmounts<TId extends string>(
  defs: readonly {
    id: TId;
    label: string;
    icon: LucideIcon;
    textColor: string;
    bgColor: string;
  }[],
  amounts: Record<TId, number>,
  total: number,
): CategoryAmount<TId>[] {
  return defs.map((def) => ({
    ...def,
    amount: amounts[def.id],
    percent: Number(((amounts[def.id] / total) * 100).toFixed(1)),
  }));
}

export const ALL_CATEGORIES: Category[] = [
  ...INCOME_CATEGORIES.map((c) => ({ ...c, type: "income" as const })),
  ...EXPENSE_CATEGORIES.map((c) => ({ ...c, type: "expense" as const })),
];

export function getCategory(id: string) {
  return ALL_CATEGORIES.find((c) => c.id === id);
}

export const groupByCategory = (transactions: RawTransaction[]) => {
  const initial = Object.fromEntries(
    ALL_CATEGORIES.map((c) => [c.id, 0]),
  ) as Record<CategoryId, number>;

  return transactions.reduce<Record<CategoryId, number>>((acc, t) => {
    acc[t.categoryId] += t.amount;
    return acc;
  }, initial);
};
