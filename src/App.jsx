import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { AppContext } from "./context/AppContext";
import { mockTransactions } from "./data/mockData";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [role, setRole] = useState("viewer");
  const [transactions, setTransactions] = useState(mockTransactions);
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const addTransaction = (tx) => {
    setTransactions((prev) => [{ ...tx, id: Date.now() }, ...prev]);
  };

  const editTransaction = (id, updated) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        filterCategory,
        setFilterCategory,
        filterType,
        setFilterType,
        searchQuery,
        setSearchQuery,
        darkMode,
        setDarkMode,
      }}
    >
      <div className={`app-shell ${darkMode ? "dark" : ""}`}>
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div className="main-area">
          <Header />
          <div className="page-content">
            {activePage === "dashboard" && <Dashboard />}
            {activePage === "transactions" && <Transactions />}
            {activePage === "insights" && <Insights />}
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
}
