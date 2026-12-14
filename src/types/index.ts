import type {
  CategoryAmount,
  CategoryId,
  ExpenseCategoryIdOrCustom,
  IncomeCategoryIdOrCustom,
} from "@/lib/category";

export interface ChangeMonthProps {
  current: number;
  offset: number;
}

export const PAYMENT_METHOD = ["Bank Transfer", "Card"] as const;
export type PaymentMethod = (typeof PAYMENT_METHOD)[number];

export interface RawTransaction {
  id: string;
  name: string;
  day: number;
  description?: string;
  amount: number;
  paymentMethod: PaymentMethod | "";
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
