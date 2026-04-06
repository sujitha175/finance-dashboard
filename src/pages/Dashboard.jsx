import { useApp } from "../context/AppContext";
import { getBalanceTrend, getCategoryBreakdown } from "../data/mockData";
import BalanceChart from "../components/BalanceChart";
import SpendingChart from "../components/SpendingChart";
import "./Dashboard.css";

function fmt(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

export default function Dashboard() {
  const { transactions } = useApp();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const balance = income - expenses;

  const trendData = getBalanceTrend(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  const recentTxs = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div>
      <h1 className="page-title">Overview</h1>
      <p className="page-subtitle">Your financial summary at a glance</p>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card balance-card">
          <p className="card-label">Total Balance</p>
          <p className="card-value">{fmt(balance)}</p>
          <p className="card-note">Income minus Expenses</p>
        </div>
        <div className="summary-card income-card">
          <p className="card-label">Total Income</p>
          <p className="card-value income-value">{fmt(income)}</p>
          <p className="card-note">All incoming credits</p>
        </div>
        <div className="summary-card expense-card">
          <p className="card-label">Total Expenses</p>
          <p className="card-value expense-value">{fmt(expenses)}</p>
          <p className="card-note">All outgoing debits</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid-2" style={{ marginBottom: "20px" }}>
        <div className="card">
          <p className="chart-title">Balance Trend</p>
          <p className="chart-sub">Last 6 months running balance</p>
          <BalanceChart data={trendData} />
        </div>
        <div className="card">
          <p className="chart-title">Spending by Category</p>
          <p className="chart-sub">Where your money goes</p>
          <SpendingChart data={categoryData} />
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <p className="chart-title" style={{ marginBottom: "14px" }}>
          Recent Transactions
        </p>
        <div className="recent-list">
          {recentTxs.map((t) => (
            <div key={t.id} className="recent-item">
              <div className="recent-left">
                <span className="recent-icon">
                  {t.type === "income" ? "↑" : "↓"}
                </span>
                <div>
                  <p className="recent-desc">{t.description}</p>
                  <p className="recent-meta">
                    {t.category} · {t.date}
                  </p>
                </div>
              </div>
              <span
                className={`recent-amount ${
                  t.type === "income" ? "income-val" : "expense-val"
                }`}
              >
                {t.type === "income" ? "+" : "-"}
                {fmt(t.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
