import { getLastMonth } from "@/lib/date";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/category";
import { buildCategoryAmounts } from "@/lib/category";
import { pctChange, sumRecord } from "@/lib/finance";
import type { MonthBase } from "@/types";

const BUDGET_CAP = 49_800_000;

const rawMonthlyData: MonthBase[] = [
  {
    income: {
      Salary: 58_500_000,
      Freelance: 13_500_000,
      Investment: 4_500_000,
    },
    expense: {
      Housing: 21_000_000,
      Groceries: 8_700_000,
      Utilities: 4_650_000,
      Transport: 3_900_000,
      Leisure: 2_850_000,
      Other: 4_211_250,
    },
    transactions: [
      {
        id: "t1",
        name: "Stripe Payout - Engineering Retainer",
        day: 30,
        description: "Monthly engineering retainer payout",
        amount: 48_000_000,
        status: "Direct Deposit",
        categoryId: "Freelance",
      },
      {
        id: "t2",
        name: "Highland Lofts Rent",
        day: 28,
        description: "Monthly apartment rent, paid automatically",
        amount: -21_000_000,
        status: "Wire Transfer",
        categoryId: "Housing",
      },
      {
        id: "t3",
        name: "Whole Foods Market",
        day: 27,
        description: "Groceries, paid by card ending 4921",
        amount: -2_134_500,
        status: "Settled",
        categoryId: "Groceries",
      },
      {
        id: "t4",
        name: "Vercel Inc - Pro Subscription",
        day: 26,
        description: "Pro plan subscription, billed monthly",
        amount: -300_000,
        status: "Recurring",
        categoryId: "Leisure",
      },
    ],
  },
  {
    income: {
      Salary: 60_000_000,
      Freelance: 15_000_000,
      Investment: 4_807_500,
    },
    expense: {
      Housing: 21_000_000,
      Groceries: 9_150_000,
      Utilities: 5_325_000,
      Transport: 4_125_000,
      Leisure: 3_075_000,
      Other: 3_978_000,
    },
    transactions: [
      {
        id: "t1",
        name: "Stripe Payout - Engineering Retainer",
        day: 30,
        description: "Monthly engineering retainer payout",
        amount: 52_000_000,
        status: "Direct Deposit",
        categoryId: "Freelance",
      },
      {
        id: "t2",
        name: "Highland Lofts Rent",
        day: 28,
        description: "Monthly apartment rent, paid automatically",
        amount: -21_000_000,
        status: "Wire Transfer",
        categoryId: "Housing",
      },
      {
        id: "t3",
        name: "Whole Foods Market",
        day: 25,
        description: "Groceries, paid by card ending 4921",
        amount: -2_200_000,
        status: "Settled",
        categoryId: "Groceries",
      },
      {
        id: "t4",
        name: "Vercel Inc - Pro Subscription",
        day: 24,
        description: "Pro plan subscription, billed monthly",
        amount: -300_000,
        status: "Recurring",
        categoryId: "Leisure",
      },
    ],
  },
  {
    income: {
      Salary: 63_000_000,
      Freelance: 17_250_000,
      Investment: 4_950_000,
    },
    expense: {
      Housing: 21_000_000,
      Groceries: 8_400_000,
      Utilities: 4_500_000,
      Transport: 3_750_000,
      Leisure: 2_700_000,
      Other: 4_509_000,
    },
    transactions: [
      {
        id: "t1",
        name: "Stripe Payout - Engineering Retainer",
        day: 30,
        description: "Monthly engineering retainer payout",
        amount: 49_500_000,
        status: "Direct Deposit",
        categoryId: "Freelance",
      },
      {
        id: "t2",
        name: "Highland Lofts Rent",
        day: 28,
        description: "Monthly apartment rent, paid automatically",
        amount: -21_000_000,
        status: "Wire Transfer",
        categoryId: "Housing",
      },
      {
        id: "t3",
        name: "Whole Foods Market",
        day: 25,
        description: "Groceries, paid by card ending 4921",
        amount: -2_450_000,
        status: "Settled",
        categoryId: "Groceries",
      },
      {
        id: "t4",
        name: "Vercel Inc - Pro Subscription",
        day: 24,
        description: "Pro plan subscription, billed monthly",
        amount: -300_000,
        status: "Recurring",
        categoryId: "Leisure",
      },
    ],
  },
  {
    income: {
      Salary: 60_750_000,
      Freelance: 15_750_000,
      Investment: 5_261_250,
    },
    expense: {
      Housing: 21_000_000,
      Groceries: 9_600_000,
      Utilities: 5_475_000,
      Transport: 4_500_000,
      Leisure: 3_300_000,
      Other: 4_281_000,
    },
    transactions: [
      {
        id: "t1",
        name: "Stripe Payout - Engineering Retainer",
        day: 30,
        description: "Monthly engineering retainer payout",
        amount: 50_500_000,
        status: "Direct Deposit",
        categoryId: "Freelance",
      },
      {
        id: "t2",
        name: "Highland Lofts Rent",
        day: 28,
        description: "Monthly apartment rent, paid automatically",
        amount: -21_000_000,
        status: "Wire Transfer",
        categoryId: "Housing",
      },
      {
        id: "t3",
        name: "Whole Foods Market",
        day: 25,
        description: "Groceries, paid by card ending 4921",
        amount: -2_650_000,
        status: "Settled",
        categoryId: "Groceries",
      },
      {
        id: "t4",
        name: "Vercel Inc - Pro Subscription",
        day: 24,
        description: "Pro plan subscription, billed monthly",
        amount: -300_000,
        status: "Recurring",
        categoryId: "Leisure",
      },
    ],
  },
  {
    income: {
      Salary: 64_500_000,
      Freelance: 18_000_000,
      Investment: 6_330_000,
    },
    expense: {
      Housing: 21_000_000,
      Groceries: 9_000_000,
      Utilities: 4_800_000,
      Transport: 4_050_000,
      Leisure: 3_000_000,
      Other: 3_151_500,
    },
    transactions: [
      {
        id: "t1",
        name: "Stripe Payout - Engineering Retainer",
        day: 30,
        description: "Monthly engineering retainer payout",
        amount: 54_000_000,
        status: "Direct Deposit",
        categoryId: "Freelance",
      },
      {
        id: "t2",
        name: "Highland Lofts Rent",
        day: 28,
        description: "Monthly apartment rent, paid automatically",
        amount: -21_000_000,
        status: "Wire Transfer",
        categoryId: "Housing",
      },
      {
        id: "t3",
        name: "Whole Foods Market",
        day: 25,
        description: "Groceries, paid by card ending 4921",
        amount: -2_350_000,
        status: "Settled",
        categoryId: "Groceries",
      },
      {
        id: "t4",
        name: "Vercel Inc - Pro Subscription",
        day: 24,
        description: "Pro plan subscription, billed monthly",
        amount: -300_000,
        status: "Recurring",
        categoryId: "Leisure",
      },
    ],
  },
  {
    // Current / active month
    income: {
      Salary: 72_300_000,
      Freelance: 16_500_000,
      Investment: 7_500_000,
    },
    expense: {
      Housing: 21_000_000,
      Groceries: 9_300_000,
      Utilities: 5_100_000,
      Transport: 4_200_000,
      Leisure: 3_150_000,
      Other: 4_957_500,
    },
    transactions: [
      {
        id: "t1",
        name: "Stripe Payout - Engineering Retainer",
        day: 5,
        description: "Monthly engineering retainer payout",
        amount: 48_000_000,
        status: "Direct Deposit",
        categoryId: "Freelance",
      },
      {
        id: "t2",
        name: "Highland Lofts Rent",
        day: 3,
        description: "Monthly apartment rent, paid automatically",
        amount: -21_000_000,
        status: "Wire Transfer",
        categoryId: "Housing",
      },
      {
        id: "t3",
        name: "Whole Foods Market",
        day: 2,
        description: "Groceries, paid by card ending 4921",
        amount: -2_134_500,
        status: "Settled",
        categoryId: "Groceries",
      },
      {
        id: "t4",
        name: "Vercel Inc - Pro Subscription",
        day: 1,
        description: "Pro plan subscription, billed monthly",
        amount: -300_000,
        status: "Recurring",
        categoryId: "Leisure",
      },
    ],
  },
];

const monthLabels = getLastMonth();

export const monthlyData = rawMonthlyData.map((m, i) => {
  const prev = rawMonthlyData[i - 1];
  const { month, year } = monthLabels[i];

  const totalIncome = rawMonthlyData
    .slice(0, i + 1)
    .reduce((total, month) => total + sumRecord(month.income), 0);
  const totalExpenses = rawMonthlyData
    .slice(0, i + 1)
    .reduce((total, month) => total + sumRecord(month.expense), 0);
  const earnedThisMonth = sumRecord(m.income);
  const spentThisMonth = sumRecord(m.expense);
  const netBalance = totalIncome - totalExpenses;

  return {
    month,
    year,
    incomeCategories: buildCategoryAmounts(
      INCOME_CATEGORIES,
      m.income,
      earnedThisMonth,
    ),
    expenseCategories: buildCategoryAmounts(
      EXPENSE_CATEGORIES,
      m.expense,
      spentThisMonth,
    ),
    totalIncome,
    totalExpenses,
    earnedThisMonth,
    spentThisMonth,
    incomeChangePct: prev
      ? pctChange(earnedThisMonth, sumRecord(prev.income))
      : null,
    expenseChangePct: prev
      ? pctChange(spentThisMonth, sumRecord(prev.expense))
      : null,
    netBalance,
    savingsRatePct: Number(((netBalance / totalIncome) * 100).toFixed(1)),
    budgetCap: BUDGET_CAP,
    budgetCapPct: Number(((spentThisMonth / BUDGET_CAP) * 100).toFixed(1)),
    inflowCount: INCOME_CATEGORIES.length,
    transactions: m.transactions.map(({ day, ...transaction }) => ({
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
