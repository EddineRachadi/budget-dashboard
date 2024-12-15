import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { Transaction, TransactionType } from "@/types/transaction";

interface BudgetStore {
  transactions: Transaction[];
  addTransaction: (data: {
    type: TransactionType;
    amount: number;
    category: string;
    description: string;
    date: string;
  }) => void;
  removeTransaction: (id: string) => void;
  clearAll: () => void;
}

export const useBudgetStore = create<BudgetStore>()(
  persist(
    (set) => ({
      transactions: [],

      addTransaction: (data) =>
        set((state) => ({
          transactions: [
            { id: uuidv4(), ...data },
            ...state.transactions,
          ].sort((a, b) => (a.date < b.date ? 1 : -1)),
        })),

      removeTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      clearAll: () => set({ transactions: [] }),
    }),
    {
      name: "budget-dashboard-storage", // clé dans localStorage
    }
  )
);
