"use client";

import { useBudgetStore } from "@/store/useBudgetStore";
import { formatCurrency } from "@/lib/budgetUtils";
import { CATEGORY_COLORS } from "@/types/transaction";
import { Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

export default function TransactionList() {
  const transactions = useBudgetStore((s) => s.transactions);
  const removeTransaction = useBudgetStore((s) => s.removeTransaction);

  return (
    <div className="card">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        Transactions récentes
      </h2>

      {transactions.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Aucune transaction pour l&apos;instant. Ajoutez-en une pour commencer
          !
        </p>
      ) : (
        <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
          {transactions.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{
                    backgroundColor: CATEGORY_COLORS[t.category] || "#64748b",
                  }}
                />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {t.description}
                  </p>
                  <p className="text-xs text-slate-400">
                    {t.category} ·{" "}
                    {format(parseISO(t.date), "d MMM yyyy", { locale: fr })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-sm font-semibold ${
                    t.type === "income" ? "text-income" : "text-expense"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}
                  {formatCurrency(t.amount)}
                </span>
                <button
                  onClick={() => removeTransaction(t.id)}
                  className="text-slate-300 transition hover:text-expense"
                  aria-label="Supprimer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
