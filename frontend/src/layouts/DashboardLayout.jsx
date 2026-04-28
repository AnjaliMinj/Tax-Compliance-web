import { BarChart3, FileText, Home, LogOut, MessageSquare, Receipt, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const nav = [
  ["overview", Home, "Overview"],
  ["documents", FileText, "Documents"],
  ["filings", BarChart3, "Filings"],
  ["chat", MessageSquare, "Chat"],
  ["invoices", Receipt, "Invoices"],
  ["clients", Users, "Clients"]
];

export function DashboardLayout({ active, setActive, children }) {
  const { user, logout } = useAuth();
  const visibleNav = nav.filter(([key]) => key !== "clients" || user.role !== "client");

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand-mark">TaxPilot</div>
        <nav>
          {visibleNav.map(([key, Icon, label]) => (
            <button className={active === key ? "active" : ""} key={key} onClick={() => setActive(key)}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <button className="logout" onClick={logout}><LogOut size={18} /> Logout</button>
      </aside>
      <section className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">{user.role}</p>
            <h1>{user.name}</h1>
          </div>
          <div className="profile-pill">{user.email}</div>
        </header>
        {children}
      </section>
    </div>
  );
}
