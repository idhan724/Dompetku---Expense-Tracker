import type { Transaction } from "@/types";
import { getCategory } from "./category";

const escapeCell = (v: string | number | undefined) => {
  const str = String(v ?? "");
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
};

export function exportTransactionsToCsv(
  transactions: Transaction[],
  filename: string,
) {
  const headers = [
    "date",
    "Name",
    "Description",
    "Category",
    "Type",
    "Payment Method",
    "Amount (IDR)",
  ];

  const rows = transactions.map((t) => [
    t.date,
    t.name,
    t.description,
    getCategory(t.categoryId)?.label ?? t.categoryId,
    getCategory(t.categoryId)?.type ?? "",
    t.paymentMethod,
    t.amount,
  ]);

  const csv = [headers, ...rows]
    .map((r) => r.map(escapeCell).join(","))
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {type: "text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
