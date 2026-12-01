import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type CategoryAmount,
} from "@/types";
import type { LucideIcon } from "lucide-react";

export function createCustomCategory(
  label: string,
  icon: LucideIcon,
  textColor: string,
  bgColor: string,
  amount = 0,
): CategoryAmount<string> {
  return {
    id: `custom-${label.toLowerCase().trim().replace(/\s+/g, "-")}`,
    label,
    icon,
    textColor,
    bgColor,
    amount,
    percent: 0,
    isCustom: true,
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

export const ALL_CATEGORIES = [
  ...INCOME_CATEGORIES.map((c) => ({ ...c, type: "income" as const })),
  ...EXPENSE_CATEGORIES.map((c) => ({ ...c, type: "expense" as const })),
];

export function getCategory(id: string) {
  return ALL_CATEGORIES.find((c) => c.id === id);
}
