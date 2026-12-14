import { getLastMonth } from "@/lib/date";
import { ALL_CATEGORIES, groupByCategory } from "@/lib/category";
import { buildCategoryAmounts } from "@/lib/category";
import { pctChange, sumTransactions } from "@/lib/finance";
import type { RawTransaction } from "@/types";

const BUDGET_CAP = 49_800_000;

const rawMonthlyData: RawTransaction[][] = [
  [
    {
      id: "t1",
      name: "Stripe Payout - Engineering Retainer",
      day: 30,
      description: "Monthly engineering retainer payout",
      amount: 48_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Freelance",
    },
    {
      id: "t2",
      name: "Highland Lofts Rent",
      day: 28,
      description: "Monthly apartment rent, paid automatically",
      amount: 21_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Housing",
    },
    {
      id: "t3",
      name: "Whole Foods Market",
      day: 27,
      description: "Groceries, paid by card ending 4921",
      amount: 2_134_500,
      paymentMethod: "Card",
      categoryId: "Groceries",
    },
    {
      id: "t4",
      name: "Vercel Inc - Pro Subscription",
      day: 26,
      description: "Pro plan subscription, billed monthly",
      amount: 300_000,
      paymentMethod: "Card",
      categoryId: "Leisure",
    },
  ],
  [
    {
      id: "t1",
      name: "Stripe Payout - Engineering Retainer",
      day: 30,
      description: "Monthly engineering retainer payout",
      amount: 52_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Freelance",
    },
    {
      id: "t2",
      name: "Highland Lofts Rent",
      day: 28,
      description: "Monthly apartment rent, paid automatically",
      amount: 21_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Housing",
    },
    {
      id: "t3",
      name: "Whole Foods Market",
      day: 25,
      description: "Groceries, paid by card ending 4921",
      amount: 2_200_000,
      paymentMethod: "Card",
      categoryId: "Groceries",
    },
    {
      id: "t4",
      name: "Vercel Inc - Pro Subscription",
      day: 24,
      description: "Pro plan subscription, billed monthly",
      amount: 300_000,
      paymentMethod: "Card",
      categoryId: "Leisure",
    },
  ],

  [
    {
      id: "t1",
      name: "Stripe Payout - Engineering Retainer",
      day: 30,
      description: "Monthly engineering retainer payout",
      amount: 49_500_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Freelance",
    },
    {
      id: "t2",
      name: "Highland Lofts Rent",
      day: 28,
      description: "Monthly apartment rent, paid automatically",
      amount: 21_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Housing",
    },
    {
      id: "t3",
      name: "Whole Foods Market",
      day: 25,
      description: "Groceries, paid by card ending 4921",
      amount: 2_450_000,
      paymentMethod: "Card",
      categoryId: "Groceries",
    },
    {
      id: "t4",
      name: "Vercel Inc - Pro Subscription",
      day: 24,
      description: "Pro plan subscription, billed monthly",
      amount: 300_000,
      paymentMethod: "Card",
      categoryId: "Leisure",
    },
  ],
  [
    {
      id: "t1",
      name: "Stripe Payout - Engineering Retainer",
      day: 30,
      description: "Monthly engineering retainer payout",
      amount: 50_500_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Freelance",
    },
    {
      id: "t2",
      name: "Highland Lofts Rent",
      day: 28,
      description: "Monthly apartment rent, paid automatically",
      amount: 21_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Housing",
    },
    {
      id: "t3",
      name: "Whole Foods Market",
      day: 25,
      description: "Groceries, paid by card ending 4921",
      amount: 2_650_000,
      paymentMethod: "Card",
      categoryId: "Groceries",
    },
    {
      id: "t4",
      name: "Vercel Inc - Pro Subscription",
      day: 24,
      description: "Pro plan subscription, billed monthly",
      amount: 300_000,
      paymentMethod: "Card",
      categoryId: "Leisure",
    },
  ],

  [
    {
      id: "t1",
      name: "Stripe Payout - Engineering Retainer",
      day: 30,
      description: "Monthly engineering retainer payout",
      amount: 54_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Freelance",
    },
    {
      id: "t2",
      name: "Highland Lofts Rent",
      day: 28,
      description: "Monthly apartment rent, paid automatically",
      amount: 21_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Housing",
    },
    {
      id: "t3",
      name: "Whole Foods Market",
      day: 25,
      description: "Groceries, paid by card ending 4921",
      amount: 2_350_000,
      paymentMethod: "Card",
      categoryId: "Groceries",
    },
    {
      id: "t4",
      name: "Vercel Inc - Pro Subscription",
      day: 24,
      description: "Pro plan subscription, billed monthly",
      amount: 300_000,
      paymentMethod: "Card",
      categoryId: "Leisure",
    },
  ],
  [
    // Current / active month
    {
      id: "t1",
      name: "Stripe Payout - Engineering Retainer",
      day: 5,
      description: "Monthly engineering retainer payout",
      amount: 48_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Freelance",
    },
    {
      id: "t2",
      name: "Highland Lofts Rent",
      day: 3,
      description: "Monthly apartment rent, paid automatically",
      amount: 21_000_000,
      paymentMethod: "Bank Transfer",
      categoryId: "Housing",
    },
    {
      id: "t3",
      name: "Whole Foods Market",
      day: 2,
      description: "Groceries, paid by card ending 4921",
      amount: 2_134_500,
      paymentMethod: "Card",
      categoryId: "Groceries",
    },
    {
      id: "t4",
      name: "Vercel Inc - Pro Subscription",
      day: 1,
      description: "Pro plan subscription, billed monthly",
      amount: 300_000,
      paymentMethod: "Card",
      categoryId: "Leisure",
    },
  ],
];

const monthLabels = getLastMonth();

export const monthlyData = rawMonthlyData.map((m, i) => {
  const prev = rawMonthlyData[i - 1];
  const { month, year } = monthLabels[i];

  const isIncome = (t: RawTransaction) =>
    ALL_CATEGORIES.some((c) => c.type === "income" && c.id === t.categoryId);

  const totalIncome = sumTransactions(
    rawMonthlyData
      .slice(0, i + 1)
      .flat()
      .filter(isIncome),
  );
  const totalExpenses = sumTransactions(
    rawMonthlyData
      .slice(0, i + 1)
      .flat()
      .filter((t) => !isIncome(t)),
  );
  const earnedThisMonth = sumTransactions(m.filter(isIncome));
  const spentThisMonth = sumTransactions(m.filter((t) => !isIncome(t)));
  const netBalance = totalIncome - totalExpenses;

  return {
    month,
    year,
    incomeCategories: buildCategoryAmounts(
      ALL_CATEGORIES.filter((c) => c.type === "income"),
      groupByCategory(m.filter(isIncome)),
      earnedThisMonth,
    ),
    expenseCategories: buildCategoryAmounts(
      ALL_CATEGORIES.filter((c) => c.type === "expense"),
      groupByCategory(m.filter((c) => !isIncome(c))),
      spentThisMonth,
    ),
    totalIncome,
    totalExpenses,
    earnedThisMonth,
    spentThisMonth,
    incomeChangePct: prev
      ? pctChange(earnedThisMonth, sumTransactions(prev.filter(isIncome)))
      : null,
    expenseChangePct: prev
      ? pctChange(spentThisMonth, sumTransactions(prev.filter((t) => !isIncome(t))))
      : null,
    netBalance,
    savingsRatePct: Number(((netBalance / totalIncome) * 100).toFixed(1)),
    budgetCap: BUDGET_CAP,
    budgetCapPct: Number(((spentThisMonth / BUDGET_CAP) * 100).toFixed(1)),
    inflowCount: ALL_CATEGORIES.filter((c) => c.type === "income").length,
    transactions: m.map(({ day, ...transaction }) => ({
      ...transaction,
      date: `${day} ${month} ${year}`,
    })),
  };
});

export const currentMonth = monthlyData[monthlyData.length - 1];
export const trendChart = monthlyData.map((m) => ({
  month: m.month,
  income: m.totalIncome,
  expenses: m.totalExpenses,
}));
