export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string; // format ISO "yyyy-MM-dd"
}

export const EXPENSE_CATEGORIES = [
  "Logement",
  "Alimentation",
  "Transport",
  "Loisirs",
  "Santé",
  "Éducation",
  "Shopping",
  "Factures",
  "Autre",
] as const;

export const INCOME_CATEGORIES = [
  "Salaire",
  "Freelance",
  "Investissement",
  "Cadeau",
  "Autre",
] as const;

export const CATEGORY_COLORS: Record<string, string> = {
  Logement: "#3b82f6",
  Alimentation: "#f59e0b",
  Transport: "#8b5cf6",
  Loisirs: "#ec4899",
  Santé: "#14b8a6",
  Éducation: "#6366f1",
  Shopping: "#f43f5e",
  Factures: "#0ea5e9",
  Salaire: "#16a34a",
  Freelance: "#22c55e",
  Investissement: "#84cc16",
  Cadeau: "#a3e635",
  Autre: "#64748b",
};
