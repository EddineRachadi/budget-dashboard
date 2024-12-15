"use client";

import { useBudgetStore } from "@/store/useBudgetStore";
import { getBalance, getTotalByType, formatCurrency } from "@/lib/budgetUtils";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

export default function SummaryCards() {
  const transactions = useBudgetStore((s) => s.transactions);

  const income = getTotalByType(transactions, "income");
  const expense = getTotalByType(transactions, "expense");
  const balance = getBalance(transactions);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="card flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Revenus</p>
          <p className="mt-1 text-2xl font-bold text-income">
            {formatCurrency(income)}
          </p>
        </div>
        <div className="rounded-full bg-green-50 p-3 text-income">
          <TrendingUp size={22} />
        </div>
      </div>

      <div className="card flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Dépenses</p>
          <p className="mt-1 text-2xl font-bold text-expense">
            {formatCurrency(expense)}
          </p>
        </div>
        <div className="rounded-full bg-red-50 p-3 text-expense">
          <TrendingDown size={22} />
        </div>
      </div>

      <div className="card flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Solde</p>
          <p
            className={`mt-1 text-2xl font-bold ${
              balance >= 0 ? "text-slate-900" : "text-expense"
            }`}
          >
            {formatCurrency(balance)}
          </p>
        </div>
        <div className="rounded-full bg-primary-50 p-3 text-primary-600">
          <Wallet size={22} />
        </div>
      </div>
    </div>
  );
}
