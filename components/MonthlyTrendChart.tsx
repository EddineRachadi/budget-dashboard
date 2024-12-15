"use client";

import { Bar } from "react-chartjs-2";
import { useBudgetStore } from "@/store/useBudgetStore";
import { getMonthlyTrend, formatCurrency } from "@/lib/budgetUtils";

export default function MonthlyTrendChart() {
  const transactions = useBudgetStore((s) => s.transactions);
  const trend = getMonthlyTrend(transactions);

  if (trend.length === 0) {
    return (
      <div className="card">
        <h2 className="mb-2 text-lg font-semibold text-slate-900">
          Tendance mensuelle
        </h2>
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Ajoutez des transactions sur plusieurs mois pour voir la tendance.
        </p>
      </div>
    );
  }

  const data = {
    labels: trend.map((t) => t.label),
    datasets: [
      {
        label: "Revenus",
        data: trend.map((t) => t.income),
        backgroundColor: "#16a34a",
        borderRadius: 4,
      },
      {
        label: "Dépenses",
        data: trend.map((t) => t.expense),
        backgroundColor: "#dc2626",
        borderRadius: 4,
      },
    ],
  };

  return (
    <div className="card">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        Tendance mensuelle
      </h2>
      <Bar
        data={data}
        options={{
          responsive: true,
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (ctx) =>
                  `${ctx.dataset.label}: ${formatCurrency(
                    ctx.parsed.y as number
                  )}`,
              },
            },
          },
          scales: {
            y: {
              ticks: {
                callback: (value) => formatCurrency(Number(value)),
              },
            },
          },
        }}
      />
    </div>
  );
}
