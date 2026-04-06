import { useApp } from "../context/AppContext";
import { getCategoryBreakdown } from "../data/mockData";
import "./Insights.css";

function fmt(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

function getMonthData(transactions, monthOffset = 0) {
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1);
  const y = target.getFullYear();
  const m = target.getMonth();
  const txs = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getFullYear() === y && d.getMonth() === m;
  });
  const income = txs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const label = target.toLocaleString("default", { month: "long", year: "numeric" });
  return { income, expense, label, txs };
}

export default function Insights() {
  const { transactions } = useApp();

  const catData = getCategoryBreakdown(transactions);
  const topCat = catData[0];

  const thisMonth = getMonthData(transactions, 0);
  const lastMonth = getMonthData(transactions, 1);

  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const savingsRate =
    totalIncome > 0
      ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1)
      : 0;

  const avgTxAmount =
    transactions.length > 0
      ? (transactions.reduce((s, t) => s + t.amount, 0) / transactions.length).toFixed(0)
      : 0;

  const expenseDiff = thisMonth.expense - lastMonth.expense;
  const diffPct =
    lastMonth.expense > 0
      ? Math.abs(((expenseDiff / lastMonth.expense) * 100).toFixed(1))
      : null;

  return (
    <div>
      <h1 className="page-title">Insights</h1>
      <p className="page-subtitle">Observations and patterns from your data</p>

      {/* Highlight cards */}
      <div className="grid-3" style={{ marginBottom: "20px" }}>
        <div className="card insight-highlight">
          <p className="insight-label">Savings Rate</p>
          <p className="insight-value accent">{savingsRate}%</p>
          <p className="insight-note">Of total income saved</p>
        </div>
        <div className="card insight-highlight">
          <p className="insight-label">Avg Transaction</p>
          <p className="insight-value">{fmt(avgTxAmount)}</p>
          <p className="insight-note">Across all records</p>
        </div>
        <div className="card insight-highlight">
          <p className="insight-label">Total Transactions</p>
          <p className="insight-value">{transactions.length}</p>
          <p className="insight-note">Across all time</p>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: "20px" }}>
        {/* Highest spending category */}
        <div className="card">
          <p className="chart-title" style={{ marginBottom: "16px" }}>
            Spending by Category
          </p>
          {catData.length === 0 ? (
            <p style={{ color: "var(--text-muted)" }}>No expense data yet.</p>
          ) : (
            <div className="cat-list">
              {catData.map((c, i) => (
                <div key={c.name} className="cat-row">
                  <span className="cat-rank">#{i + 1}</span>
                  <span className="cat-name">{c.name}</span>
                  <span
                    className="cat-amount"
                    style={{ color: i === 0 ? "var(--danger)" : "var(--text-primary)" }}
                  >
                    {fmt(c.value)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Monthly comparison */}
        <div className="card">
          <p className="chart-title" style={{ marginBottom: "16px" }}>
            Monthly Comparison
          </p>
          <div className="month-comp">
            {[lastMonth, thisMonth].map((m, i) => (
              <div key={i} className="month-block">
                <p className="month-name">{m.label}</p>
                <div className="month-row">
                  <span className="month-stat-label">Income</span>
                  <span style={{ color: "var(--accent)", fontWeight: 600 }}>
                    {fmt(m.income)}
                  </span>
                </div>
                <div className="month-row">
                  <span className="month-stat-label">Expense</span>
                  <span style={{ color: "var(--danger)", fontWeight: 600 }}>
                    {fmt(m.expense)}
                  </span>
                </div>
                <div className="month-row">
                  <span className="month-stat-label">Net</span>
                  <span
                    style={{
                      fontWeight: 600,
                      color:
                        m.income - m.expense >= 0
                          ? "var(--accent)"
                          : "var(--danger)",
                    }}
                  >
                    {fmt(m.income - m.expense)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {diffPct !== null && (
            <div
              className={`diff-banner ${expenseDiff > 0 ? "diff-up" : "diff-down"}`}
            >
              {expenseDiff > 0 ? "▲" : "▼"} Spending{" "}
              {expenseDiff > 0 ? "increased" : "decreased"} by {diffPct}% vs
              last month
            </div>
          )}
        </div>
      </div>

      {/* Observations */}
      <div className="card">
        <p className="chart-title" style={{ marginBottom: "14px" }}>
          Key Observations
        </p>
        <div className="obs-list">
          {topCat && (
            <div className="obs-item">
              <span className="obs-icon obs-warn">!</span>
              <p>
                Your biggest spending category is <strong>{topCat.name}</strong> at{" "}
                <strong>{fmt(topCat.value)}</strong>. Consider reviewing this.
              </p>
            </div>
          )}
          <div className="obs-item">
            <span className="obs-icon obs-info">i</span>
            <p>
              Your overall savings rate is <strong>{savingsRate}%</strong>.{" "}
              {Number(savingsRate) >= 20
                ? "That's healthy — keep it up!"
                : "Aim for at least 20% for better financial health."}
            </p>
          </div>
          {diffPct !== null && (
            <div className="obs-item">
              <span
                className={`obs-icon ${expenseDiff > 0 ? "obs-warn" : "obs-good"}`}
              >
                {expenseDiff > 0 ? "↑" : "↓"}
              </span>
              <p>
                Expenses {expenseDiff > 0 ? "went up" : "went down"} by{" "}
                <strong>{diffPct}%</strong> compared to last month.
              </p>
            </div>
          )}
          <div className="obs-item">
            <span className="obs-icon obs-info">₹</span>
            <p>
              Average transaction size is <strong>{fmt(avgTxAmount)}</strong> across{" "}
              {transactions.length} records.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
