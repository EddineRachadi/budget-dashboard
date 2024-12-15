# 💰 Budget Dashboard

Un dashboard de suivi de budget personnel construit avec **Next.js 14**, **TypeScript**, **Tailwind CSS** et **Chart.js**. Ajoutez vos revenus et dépenses, visualisez leur répartition par catégorie et suivez votre tendance mensuelle. Toutes les données sont sauvegardées automatiquement dans le **localStorage** du navigateur.

## ✨ Fonctionnalités

- ➕ Ajout rapide de transactions (revenu ou dépense) avec catégorie, description et date
- 📊 Graphique en anneau (doughnut) de la répartition des dépenses par catégorie
- 📈 Graphique en barres de la tendance des 6 derniers mois (revenus vs dépenses)
- 💳 Cartes de résumé : total des revenus, dépenses et solde net
- 🗑️ Suppression de transactions en un clic
- 💾 Persistance automatique via `localStorage` (aucune donnée perdue au rafraîchissement)
- 🎨 Interface soignée avec Tailwind CSS

## 🖥️ Aperçu

```
┌─────────────────────────────────────────────┐
│  Revenus  │  Dépenses  │  Solde              │
├─────────────────────┬─────────────────────────┤
│  Formulaire d'ajout │  Camembert catégories   │
│                     │  Barres tendance         │
│                     │  Liste des transactions  │
└─────────────────────┴─────────────────────────┘
```

## 🚀 Installation

Prérequis : [Node.js](https://nodejs.org/) 18.17 ou supérieur.

```bash
# 1. Cloner le dépôt
git clone https://github.com/<votre-utilisateur>/budget-dashboard.git
cd budget-dashboard

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

## 🏗️ Build de production

```bash
npm run build
npm run start
```

## 🧱 Stack technique

| Techno | Usage |
|---|---|
| [Next.js 14](https://nextjs.org/) (App Router) | Framework React |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Zustand](https://github.com/pmndrs/zustand) (+ middleware `persist`) | État global et sauvegarde localStorage |
| [Chart.js](https://www.chartjs.org/) / [react-chartjs-2](https://react-chartjs-2.js.org/) | Visualisation de données |
| [date-fns](https://date-fns.org/) | Manipulation de dates |
| [lucide-react](https://lucide.dev/) | Icônes |

## 📂 Structure du projet

```
budget-dashboard/
├── app/
│   ├── layout.tsx           # Layout racine
│   ├── page.tsx             # Page principale du dashboard
│   └── globals.css          # Styles globaux Tailwind
├── components/
│   ├── SummaryCards.tsx     # Cartes revenus/dépenses/solde
│   ├── TransactionForm.tsx  # Formulaire d'ajout
│   ├── TransactionList.tsx  # Liste + suppression
│   ├── CategoryPieChart.tsx # Camembert des dépenses
│   ├── MonthlyTrendChart.tsx# Barres tendance mensuelle
│   └── ChartRegistry.tsx    # Enregistrement des éléments Chart.js
├── store/
│   └── useBudgetStore.ts    # Store Zustand + persist (localStorage)
├── lib/
│   └── budgetUtils.ts       # Calculs (totaux, regroupements par catégorie/mois)
└── types/
    └── transaction.ts       # Types et catégories prédéfinies
```

## 🔄 Migrer vers une vraie base de données

Le projet utilise `localStorage` par défaut pour rester simple à déployer. Pour passer à une persistance côté serveur :

- **Supabase** : remplacez les actions du store (`addTransaction`, `removeTransaction`) par des appels à `supabase.from('transactions')`, et chargez les données initiales via `useEffect` + `getServerSideProps`/Server Actions.
- **SQLite (via Prisma)** : créez un modèle `Transaction`, exposez des routes API (`app/api/transactions/route.ts`) et remplacez le store Zustand par des appels `fetch` vers ces routes.

## 🗺️ Pistes d'amélioration

- [ ] Authentification multi-utilisateurs (Supabase Auth / NextAuth)
- [ ] Budgets prévisionnels par catégorie avec alertes de dépassement
- [ ] Export des transactions en CSV
- [ ] Filtres par période (semaine, mois, année, plage personnalisée)
- [ ] Mode sombre

## 📝 Licence

Ce projet est sous licence [MIT](./LICENSE).
