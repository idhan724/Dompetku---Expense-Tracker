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

export const INCOME_CATEGORIES = [
  {
    id: "salary",
    label: "Primary Salary & Staking",
    icon: Landmark,
    textColor: "text-primary",
    bgColor: "bg-primary",
  },
  {
    id: "freelance",
    label: "Freelance & Retainers",
    icon: Briefcase,
    textColor: "text-purple-500",
    bgColor: "bg-purple-500",
  },
  {
    id: "investment",
    label: "Investment Dividends",
    icon: TrendingUp,
    textColor: "text-emerald-500",
    bgColor: "bg-emerald-500",
  },
] as const;

export const EXPENSE_CATEGORIES = [
  {
    id: "housing",
    label: "Housing & Rent",
    icon: Home,
    textColor: "text-primary",
    bgColor: "bg-primary",
  },
  {
    id: "groceries",
    label: "Groceries & Dining",
    icon: Utensils,
    textColor: "text-green-500",
    bgColor: "bg-green-500",
  },
  {
    id: "utilities",
    label: "Utilities & Bills",
    icon: Zap,
    textColor: "text-yellow-500",
    bgColor: "bg-yellow-500",
  },
  {
    id: "transport",
    label: "Transportation",
    icon: Car,
    textColor: "text-purple-500",
    bgColor: "bg-purple-500",
  },
  {
    id: "leisure",
    label: "Leisure & Subscriptions",
    icon: Tv,
    textColor: "text-indigo-500",
    bgColor: "bg-indigo-500",
  },
  {
    id: "other",
    label: "Other Outflows",
    icon: MoreHorizontal,
    textColor: "text-emerald-500",
    bgColor: "bg-emerald-500",
  },
] as const;

export type IncomeCategoryId = (typeof INCOME_CATEGORIES)[number]["id"];
export type ExpenseCategoryId = (typeof EXPENSE_CATEGORIES)[number]["id"];

export type IncomeCategoryIdOrCustom = IncomeCategoryId | (string & {});
export type ExpenseCategoryIdOrCustom = ExpenseCategoryId | (string & {});

export interface MonthBase {
  income: Record<IncomeCategoryId, number>;
  expense: Record<ExpenseCategoryId, number>;
  transactions: RawTransaction[];
}

export interface ChangeMonthProps {
  current: number;
  offset: number;
}

export interface RawTransaction {
  id: string;
  name: string;
  day: number;
  meta: string;
  amount: number;
  status: string;
  categoryId: IncomeCategoryId | ExpenseCategoryId;
}

export interface Transaction extends Omit<RawTransaction, "day"> {
  date: string;
}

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

export interface MonthlyData {
  month: string;
  year: number;
  incomeCategories: CategoryAmount<IncomeCategoryId>[];
  expenseCategories: CategoryAmount<ExpenseCategoryId>[];
  totalIncome: number;
  totalExpenses: number;
  incomeChangePct: number | null;
  expenseChangePct: number | null;
  netBalance: number;
  savingsRatePct: number;
  budgetCap: number;
  budgetCapPct: number;
  inflowCount: number;
  transactions: Transaction[];
}
