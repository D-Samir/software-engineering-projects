import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import Badge from "../components/Badge";
import Icon from "../components/Icon";
import EmptyState from "../components/EmptyState";
import { api } from "../api/api";
import { useApi } from "../api/useApi";
import { useAuth } from "../context/AuthContext";

const fmt = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function MyAccount() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "claims" ? "claims" : "reports";
  const { data: items } = useApi(() => api.getItems());
  const { data: claims } = useApi(() => api.getClaims());

  const myReports = (items || []).filter((i) => i.reporterId === user.id);
  const myClaims = (claims || []).filter((c) => c.userId === user.id);
  const returned = myReports.filter((i) => i.type === "found" && i.status === "returned").length;
  const pending = myClaims.find((c) => c.status === "pending");
  const approved = myClaims.find((c) => c.status === "approved");
  const matched = myReports.find((i) => i.status === "matched");

  return (
    <Layout>
      <div className="container">
        <div className="page-head row between">
          <h1>My account</h1>
          <button className="btn btn-ghost"><Icon name="settings" size={18} /> Settings</button>
        </div>

        <div className="card profile">
          <span className="avatar avatar-lg">{user.initials}</span>
          <div>
            <h2>{user.name}</h2>
            <div className="muted">{user.email}</div>
            {user.major && <div className="hint">{user.major} · {user.year}</div>}
          </div>
          <div className="stats">
            <div><b>{myReports.length}</b><span>Reports</span></div>
            <div><b>{myClaims.length}</b><span>Claims</span></div>
            <div><b>{returned}</b><span>Items returned</span></div>
          </div>
        </div>

        {approved ? (
          <div className="alert green">
            <span className="alert-icon"><Icon name="check" size={20} stroke={2.4} /></span>
            <div><b>Your {approved.item.title} is ready for pickup</b><span>Collect it from Student Affairs, Building A. Bring your student ID.</span></div>
            <Link to={`/items/${approved.itemId}`} className="btn btn-success">View item <Icon name="arrowRight" size={16} /></Link>
          </div>
        ) : pending ? (
          <div className="alert">
            <span className="alert-icon"><Icon name="clock" size={20} /></span>
            <div><b>Your claim is being reviewed</b><span>Student Affairs will reply about the {pending.item.title} within one working day.</span></div>
            <button className="btn btn-primary" onClick={() => setParams({ tab: "claims" })}>View claim <Icon name="arrowRight" size={16} /></button>
          </div>
        ) : matched ? (
          <div className="alert">
            <span className="alert-icon"><Icon name="search" size={20} /></span>
            <div><b>We found a possible match for your lost item</b><span>Someone handed in an item like your {matched.title}. Does it look like yours?</span></div>
            <Link to="/browse?type=found" className="btn btn-primary">View items <Icon name="arrowRight" size={16} /></Link>
          </div>
        ) : null}

        <div className="tabs" style={{ marginTop: 32 }}>
          <button className={"tab" + (tab === "reports" ? " on" : "")} onClick={() => setParams({})}>My reports ({myReports.length})</button>
          <button className={"tab" + (tab === "claims" ? " on" : "")} onClick={() => setParams({ tab: "claims" })}>My claims ({myClaims.length})</button>
        </div>

        <div className="card table">
          <div className="tr th"><span>Item</span><span>Type</span><span>Date</span><span>Status</span><span /></div>
          {tab === "reports" && myReports.map((i) => (
            <div className="tr" key={i.id}>
              <b>{i.title}</b>
              <span className="muted">{i.type === "lost" ? "Lost" : "Found"}</span>
              <span className="muted">{fmt(i.date)}</span>
              <span><Badge status={i.status} dot={false} /></span>
              <Link to={`/items/${i.id}`} className="link small">View report <Icon name="arrowRight" size={14} /></Link>
            </div>
          ))}
          {tab === "claims" && myClaims.map((c) => (
            <div className="tr" key={c.id}>
              <b>{c.item.title}</b>
              <span className="muted">Claim</span>
              <span className="muted">{fmt(c.date)}</span>
              <span><Badge status={c.status} dot={false} /></span>
              <Link to={`/items/${c.itemId}`} className="link small">View item <Icon name="arrowRight" size={14} /></Link>
            </div>
          ))}
          {((tab === "reports" && !myReports.length) || (tab === "claims" && !myClaims.length)) && (
            <EmptyState title={tab === "reports" ? "No reports yet" : "No claims yet"}
              text={tab === "reports" ? "Lost or found something? Post a report and it shows up here." : "When you claim a found item, you can follow it here."}
              action={<Link to={tab === "reports" ? "/report" : "/browse"} className="btn btn-primary">{tab === "reports" ? "Report an item" : "Browse items"}</Link>} />
          )}
        </div>

        <div className="row between" style={{ marginTop: 24 }}>
          <span className="hint">Manage your reports and track every claim in one place.</span>
          <button className="btn btn-ghost" onClick={() => { logout(); navigate("/"); }}><Icon name="logout" size={18} /> Log out</button>
        </div>
      </div>
    </Layout>
  );
}
