"use client";

import { useState } from "react";
import { useBudgetStore } from "@/store/useBudgetStore";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  TransactionType,
} from "@/types/transaction";
import { Plus } from "lucide-react";

export default function TransactionForm() {
  const addTransaction = useBudgetStore((s) => s.addTransaction);

  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(
    () => new Date().toISOString().slice(0, 10)
  );

  const categories = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(
      newType === "expense" ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0) return;

    addTransaction({
      type,
      amount: parsedAmount,
      category,
      description: description.trim() || category,
      date,
    });

    setAmount("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">
        Ajouter une transaction
      </h2>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleTypeChange("expense")}
          className={`rounded-lg border py-2 text-sm font-semibold transition ${
            type === "expense"
              ? "border-expense bg-red-50 text-expense"
              : "border-slate-200 text-slate-500 hover:bg-slate-50"
          }`}
        >
          Dépense
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange("income")}
          className={`rounded-lg border py-2 text-sm font-semibold transition ${
            type === "income"
              ? "border-income bg-green-50 text-income"
              : "border-slate-200 text-slate-500 hover:bg-slate-50"
          }`}
        >
          Revenu
        </button>
      </div>

      <div>
        <label className="label-field">Montant (€)</label>
        <input
          type="number"
          min="0"
          step="0.01"
          className="input-field"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="label-field">Catégorie</label>
        <select
          className="input-field"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label-field">Description (optionnel)</label>
        <input
          className="input-field"
          placeholder="Ex : Courses de la semaine"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <label className="label-field">Date</label>
        <input
          type="date"
          className="input-field"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn-primary w-full">
        <Plus size={16} /> Ajouter
      </button>
    </form>
  );
}
