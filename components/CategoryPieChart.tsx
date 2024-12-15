"use client";

import { Doughnut } from "react-chartjs-2";
import { useBudgetStore } from "@/store/useBudgetStore";
import { getCategoryBreakdown, formatCurrency } from "@/lib/budgetUtils";
import { CATEGORY_COLORS } from "@/types/transaction";

export default function CategoryPieChart() {
  const transactions = useBudgetStore((s) => s.transactions);
  const breakdown = getCategoryBreakdown(transactions, "expense");

  if (breakdown.length === 0) {
    return (
      <div className="card">
        <h2 className="mb-2 text-lg font-semibold text-slate-900">
          Répartition des dépenses
        </h2>
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Ajoutez des dépenses pour voir apparaître le graphique.
        </p>
      </div>
    );
  }

  const data = {
    labels: breakdown.map((b) => b.category),
    datasets: [
      {
        data: breakdown.map((b) => b.total),
        backgroundColor: breakdown.map(
          (b) => CATEGORY_COLORS[b.category] || "#64748b"
        ),
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  };

  return (
    <div className="card">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        Répartition des dépenses
      </h2>
      <div className="mx-auto max-w-[280px]">
        <Doughnut
          data={data}
          options={{
            plugins: {
              legend: {
                position: "bottom",
                labels: { boxWidth: 10, font: { size: 11 } },
              },
              tooltip: {
                callbacks: {
                  label: (ctx) =>
                    `${ctx.label}: ${formatCurrency(ctx.parsed as number)}`,
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
}
