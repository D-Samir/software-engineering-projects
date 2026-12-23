import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import Icon from "./Icon";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user && user.role === "admin";

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Logo />
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/browse">Browse items</NavLink>
          <Link to="/#how-it-works" onClick={() => setTimeout(() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" }), 50)}>
            How it works
          </Link>
        </nav>
        <div className="nav-right">
          {!user && (
            <>
              <Link to="/login" className="btn btn-ghost">Log in</Link>
              <Link to="/signup" className="btn btn-primary">Sign up</Link>
            </>
          )}
          {user && (
            <>
              <Link to={isAdmin ? "/admin" : "/notifications"} className="icon-btn" aria-label="Notifications">
                <Icon name="bell" />
              </Link>
              {!isAdmin && (
                <button className="btn btn-primary" onClick={() => navigate("/report")}>
                  <Icon name="plus" size={18} stroke={2.2} /> Report an item
                </button>
              )}
              <Link to={isAdmin ? "/admin" : "/account"} className="avatar" title={user.name}>{user.initials}</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
