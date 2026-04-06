import { useApp } from "../context/AppContext";
import "./Sidebar.css";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "transactions", label: "Transactions", icon: "⇄" },
  { id: "insights", label: "Insights", icon: "◎" },
];

export default function Sidebar({ activePage, setActivePage }) {
  const { role, setRole, darkMode, setDarkMode } = useApp();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-mark">₹</span>
        <span className="logo-text">FinTrack</span>
      </div>

      <nav className="sidebar-nav">
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="role-section">
          <p className="role-label">Role</p>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="role-select"
          >
            <option value="viewer">👁 Viewer</option>
            <option value="admin">🔑 Admin</option>
          </select>
        </div>

        <button
          className="dark-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle dark mode"
        >
          {darkMode ? "☀ Light" : "◑ Dark"}
        </button>
      </div>
    </aside>
  );
}
