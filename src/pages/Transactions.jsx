import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";
import TransactionModal from "../components/TransactionModal";
import "./Transactions.css";

function fmt(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

export default function Transactions() {
  const {
    role,
    transactions,
    deleteTransaction,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    searchQuery,
    setSearchQuery,
  } = useApp();

  const [sortBy, setSortBy] = useState("date-desc");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  // Filter
  let filtered = transactions.filter((t) => {
    const matchCat = filterCategory === "all" || t.category === filterCategory;
    const matchType = filterType === "all" || t.type === filterType;
    const matchSearch =
      !searchQuery ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchType && matchSearch;
  });

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "date-desc") return new Date(b.date) - new Date(a.date);
    if (sortBy === "date-asc") return new Date(a.date) - new Date(b.date);
    if (sortBy === "amount-desc") return b.amount - a.amount;
    if (sortBy === "amount-asc") return a.amount - b.amount;
    return 0;
  });

  const openAdd = () => {
    setEditTarget(null);
    setModalOpen(true);
  };

  const openEdit = (tx) => {
    setEditTarget(tx);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="tx-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{filtered.length} records found</p>
        </div>
        {role === "admin" && (
          <button className="btn btn-primary" onClick={openAdd}>
            + Add Transaction
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="card tx-filters">
        <input
          type="text"
          placeholder="🔍  Search by name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ maxWidth: 260 }}
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date-desc">Date: Newest</option>
          <option value="date-asc">Date: Oldest</option>
          <option value="amount-desc">Amount: High→Low</option>
          <option value="amount-asc">Amount: Low→High</option>
        </select>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="card empty-state">
          <p>No transactions match your filters.</p>
        </div>
      ) : (
        <div className="card tx-table-wrap">
          <table className="tx-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                {role === "admin" && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td className="date-cell">{t.date}</td>
                  <td className="desc-cell">{t.description}</td>
                  <td>
                    <span className="cat-tag">{t.category}</span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        t.type === "income" ? "badge-income" : "badge-expense"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={`amount-cell ${
                      t.type === "income" ? "income-val" : "expense-val"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {fmt(t.amount)}
                  </td>
                  {role === "admin" && (
                    <td className="actions-cell">
                      <button
                        className="btn btn-ghost"
                        style={{ padding: "5px 10px", fontSize: "12px" }}
                        onClick={() => openEdit(t)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        style={{ padding: "5px 10px", fontSize: "12px" }}
                        onClick={() => deleteTransaction(t.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <TransactionModal
          onClose={() => setModalOpen(false)}
          editTarget={editTarget}
        />
      )}
    </div>
  );
}
