# FinTrack — Finance Dashboard UI

A clean and interactive finance dashboard built with **React + Vite**, using only static/mock data. No backend required.

---

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm

### Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── App.jsx                  # Root component, wraps everything in Context
├── App.css                  # Global styles, CSS variables, shared classes
├── main.jsx                 # React DOM entry point
├── context/
│   └── AppContext.js        # Global state via React Context
├── data/
│   └── mockData.js          # 25 mock transactions + data helper functions
├── components/
│   ├── Sidebar.jsx/css      # Navigation, role switcher, dark mode
│   ├── Header.jsx/css       # Top bar with current date and role badge
│   ├── BalanceChart.jsx     # SVG line chart — 6-month balance trend
│   ├── SpendingChart.jsx    # Horizontal bar chart — category breakdown
│   └── TransactionModal.jsx # Add / Edit transaction modal (Admin only)
└── pages/
    ├── Dashboard.jsx/css    # Overview: summary cards + charts + recent txs
    ├── Transactions.jsx/css # Full table: search, filter, sort, CRUD
    └── Insights.jsx/css     # Savings rate, monthly comparison, observations
```

---

## Features

### 1. Dashboard Overview
- **Summary cards**: Total Balance, Total Income, Total Expenses
- **Balance Trend Chart**: SVG line chart showing running balance over 6 months
- **Spending Breakdown**: Horizontal bar chart showing top spending categories
- **Recent Transactions**: Last 5 transactions at a glance

### 2. Transactions Section
- Full table with **Date, Description, Category, Type, Amount**
- **Search** by description or category name
- **Filter** by category and by type (income / expense)
- **Sort** by date (newest/oldest) or amount (high/low)
- Admin can **Add, Edit, Delete** transactions via a modal

### 3. Role-Based UI (Simulated)
- Switch roles using the **dropdown in the sidebar** — no login required
- **Viewer**: Can browse dashboard, transactions, and insights. No edit controls shown.
- **Admin**: Full access — Add Transaction button appears, Edit and Delete buttons visible in the table.

### 4. Insights Section
- **Savings Rate**: Percentage of income saved overall
- **Average Transaction Size**: Across all records
- **Spending by Category**: Ranked list of all expense categories
- **Monthly Comparison**: This month vs last month — income, expense, net
- **Key Observations**: Auto-generated plain-language observations from the data

### 5. State Management
- Managed entirely via **React Context** (`AppContext`)
- State includes: transactions list, active filters, search query, selected role, dark mode
- All pages read from and write to the same shared context — no prop drilling

### 6. UI / UX
- **Dark mode** toggle in the sidebar
- **Responsive** layout (sidebar hides on mobile, grid stacks)
- **Empty state** handled — shows a message when no transactions match filters
- Clean, readable typography using Google Fonts (DM Serif Display + DM Sans)
- Custom SVG charts — no external chart library used

---

## Optional Enhancements Included
- ✅ Dark mode
- ✅ Animations (modal entrance, card hover lift, bar chart fill transition)

---

## Assumptions Made
- All data is static/mock — no API calls or backend
- Role switching is purely a UI simulation via a dropdown
- Charts are custom SVG — kept intentionally lightweight without adding Recharts or Chart.js
- Currency is INR (₹) since the data is India-focused

---

## Tech Stack
- **React 18** with functional components and hooks
- **Vite** as the build tool
- **React Context API** for state management
- **CSS** (plain, no framework) with CSS custom properties for theming
- **Google Fonts** for typography
