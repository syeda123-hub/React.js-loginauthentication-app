import { NavLink } from "react-router-dom";
import { auth } from "../firebase";
import "./Sidebar.css";

export default function Sidebar() {
  const handleLogout = async () => {
    await auth.signOut();
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">📊 Dashboard</h2>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          📊 Reports & Analytics
        </NavLink>
        <NavLink to="/upload" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          📤 Upload
        </NavLink>
      </nav>
      <button onClick={handleLogout} className="logout-btn">🚪 Logout</button>
    </aside>
  );
}
