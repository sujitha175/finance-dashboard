import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";
import "./TransactionModal.css";

export default function TransactionModal({ onClose, editTarget }) {
  const { addTransaction, editTransaction } = useApp();

  const [form, setForm] = useState(
    editTarget || {
      description: "",
      amount: "",
      category: CATEGORIES[0],
      type: "expense",
      date: new Date().toISOString().split("T")[0],
    }
  );

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.description.trim()) return setError("Description is required.");
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      return setError("Enter a valid amount.");
    if (!form.date) return setError("Date is required.");

    const tx = { ...form, amount: Number(form.amount) };
    if (editTarget) {
      editTransaction(editTarget.id, tx);
    } else {
      addTransaction(tx);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{editTarget ? "Edit Transaction" : "New Transaction"}</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <label>Description</label>
          <input
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Grocery Store"
          />

          <label>Amount (₹)</label>
          <input
            name="amount"
            type="number"
            value={form.amount}
            onChange={handleChange}
            placeholder="e.g. 1500"
          />

          <label>Date</label>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
          />

          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label>Type</label>
          <div className="type-toggle">
            {["income", "expense"].map((t) => (
              <button
                key={t}
                className={`type-btn ${form.type === t ? "active-" + t : ""}`}
                onClick={() => setForm({ ...form, type: t })}
              >
                {t === "income" ? "↑ Income" : "↓ Expense"}
              </button>
            ))}
          </div>

          {error && <p className="modal-error">{error}</p>}
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {editTarget ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
