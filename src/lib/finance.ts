import type { RawTransaction } from "@/types";

export const sumTransactions = (t: RawTransaction[]) => t.reduce((total, t) => total + t.amount, 0)

export const pctChange = (curr: number, prev: number) => {
  if (prev === 0) return curr === 0 ? 0 : null;

  return Number((((curr - prev) / prev) * 100).toFixed(1));
};

export const avgMonthlyGrowth = <T>( data: T[], getValue: (item: T) => number, count = 6) => {
  const last = data.slice(-count);
  if (last.length < 2) return null;

  const changes = last.slice(1).map((item, i) => pctChange(getValue(item), getValue(last[i]))).filter((p): p is number => p !== null);

  if(changes.length === 0) return null;

  return Number((changes.reduce((a, b) => a + b, 0) / changes.length).toFixed(1));
} 
