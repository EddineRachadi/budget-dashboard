import ChartRegistry from "@/components/ChartRegistry";
import SummaryCards from "@/components/SummaryCards";
import TransactionForm from "@/components/TransactionForm";
import TransactionList from "@/components/TransactionList";
import CategoryPieChart from "@/components/CategoryPieChart";
import MonthlyTrendChart from "@/components/MonthlyTrendChart";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <ChartRegistry />

      <div className="mx-auto mb-8 max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          💰 Budget Dashboard
        </h1>
        <p className="mt-1 text-slate-500">
          Suivez vos revenus et dépenses, et visualisez leur répartition en un
          coup d&apos;œil.
        </p>
      </div>

      <div className="mx-auto max-w-6xl space-y-6">
        <SummaryCards />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <TransactionForm />
          </div>
          <div className="space-y-6 lg:col-span-2">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <CategoryPieChart />
              <MonthlyTrendChart />
            </div>
            <TransactionList />
          </div>
        </div>
      </div>
    </main>
  );
}
