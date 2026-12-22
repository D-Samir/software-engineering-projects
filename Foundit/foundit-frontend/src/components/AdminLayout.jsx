import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import Icon from "./Icon";

const LINKS = [
  { to: "/admin", icon: "grid", label: "Overview", end: true },
  { to: "/admin/pickup", icon: "box", label: "Ready for pickup" },
];

export default function AdminLayout({ children, pending = 0 }) {
  const { user, logout } = useAuth();
  return (
    <div className="page">
      <header className="nav">
        <div className="container nav-inner">
          <Logo to="/admin" />
          <span className="admin-tag">Admin workspace</span>
          <div className="nav-right">
            <span className="icon-btn"><Icon name="bell" /></span>
            <span className="avatar">{user?.initials}</span>
          </div>
        </div>
      </header>
      <main className="page-main">
        <div className="container admin-wrap">
          <aside className="card admin-side">
            <span className="side-label">Admin workspace</span>
            <nav>
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className="side-link">
                  <Icon name={l.icon} size={20} /> {l.label}
                  {l.to === "/admin" && pending > 0 && <em className="side-count">{pending}</em>}
                </NavLink>
              ))}
            </nav>
            <div className="side-info">
              <b>Student Affairs</b>
              <span>Ground floor, Building A</span>
              <span>Sun–Thu, 9 AM–4 PM</span>
            </div>
            <Link to="/" className="btn btn-ghost btn-block">Back to FoundIt</Link>
            <button className="btn btn-ghost btn-block" onClick={logout}><Icon name="logout" size={18} /> Log out</button>
          </aside>
          <section className="admin-main">{children}</section>
        </div>
      </main>
    </div>
  );
}
