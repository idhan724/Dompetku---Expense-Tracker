import type {
  CategoryAmount,
  CategoryId,
  ExpenseCategoryIdOrCustom,
  IncomeCategoryIdOrCustom,
} from "@/lib/category";

export interface MonthBase {
  income: Record<IncomeCategoryIdOrCustom, number>;
  expense: Record<ExpenseCategoryIdOrCustom, number>;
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
  description: string;
  amount: number;
  status: string;
  categoryId: CategoryId;
}

export interface Transaction extends Omit<RawTransaction, "day"> {
  date: string;
}

export const TRANSACTIONS_TABS = ["All", "Income", "Expense"] as const;
export type TransactionsTabs = (typeof TRANSACTIONS_TABS)[number];

export interface MonthlyData {
  month: string;
  year: number;
  incomeCategories: CategoryAmount<IncomeCategoryIdOrCustom>[];
  expenseCategories: CategoryAmount<ExpenseCategoryIdOrCustom>[];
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
