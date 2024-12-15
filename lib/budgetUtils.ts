import { Transaction } from "@/types/transaction";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

export function getTotalByType(
  transactions: Transaction[],
  type: "income" | "expense"
) {
  return transactions
    .filter((t) => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getBalance(transactions: Transaction[]) {
  return (
    getTotalByType(transactions, "income") -
    getTotalByType(transactions, "expense")
  );
}

export function getCategoryBreakdown(
  transactions: Transaction[],
  type: "income" | "expense"
) {
  const map = new Map<string, number>();
  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      map.set(t.category, (map.get(t.category) || 0) + t.amount);
    });
  return Array.from(map.entries())
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

export function getMonthlyTrend(transactions: Transaction[]) {
  const map = new Map<string, { income: number; expense: number }>();

  transactions.forEach((t) => {
    const monthKey = t.date.slice(0, 7); // "yyyy-MM"
    const entry = map.get(monthKey) || { income: 0, expense: 0 };
    if (t.type === "income") entry.income += t.amount;
    else entry.expense += t.amount;
    map.set(monthKey, entry);
  });

  return Array.from(map.entries())
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .slice(-6) // les 6 derniers mois avec des données
    .map(([month, values]) => ({
      label: format(parseISO(`${month}-01`), "MMM yyyy", { locale: fr }),
      ...values,
    }));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}
