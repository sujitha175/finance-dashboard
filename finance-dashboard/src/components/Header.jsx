import { useApp } from "../context/AppContext";
import "./Header.css";

export default function Header() {
  const { role } = useApp();
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="header">
      <div className="header-date">{today}</div>
      <div className="header-role-badge">
        {role === "admin" ? "🔑 Admin" : "👁 Viewer"}
      </div>
    </header>
  );
}
