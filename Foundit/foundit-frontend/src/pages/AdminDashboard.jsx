import { useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import Badge from "../components/Badge";
import Icon from "../components/Icon";
import EmptyState from "../components/EmptyState";
import { api } from "../api/api";
import { useApi } from "../api/useApi";

const STOP = ["a", "an", "the", "and", "my", "it", "is", "of", "on", "in", "with"];
const words = (s = "") => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(" ").filter((w) => w && !STOP.includes(w));
// simple check: most of the finder's key words appear in the student's answer
export const answersMatch = (claimant, finder) => {
  const f = words(finder), c = words(claimant);
  if (!f.length || !c.length) return false;
  return f.filter((w) => c.includes(w)).length / f.length >= 0.6;
};

export default function AdminDashboard() {
  const { data: claims, reload } = useApi(() => api.getClaims());
  const { data: items } = useApi(() => api.getItems());
  const { data: stats } = useApi(() => api.getStats());
  const [toast, setToast] = useState("");

  const pending = (claims || []).filter((c) => c.status === "pending");
  const ready = (claims || []).filter((c) => c.status === "approved").length;
  const newReports = (items || []).filter((i) => i.status !== "returned").slice(0, 4);
  const maxPlace = stats ? Math.max(...stats.places.map((p) => p.count)) : 1;

  const decide = async (claim, status) => {
    await api.updateClaim(claim.id, status);
    setToast(status === "approved" ? `Claim ${claim.id} approved. It’s now in Ready for pickup.` : `Claim ${claim.id} rejected. The student was notified.`);
    setTimeout(() => setToast(""), 3000);
    reload();
  };

  return (
    <AdminLayout pending={pending.length}>
      <div className="row between">
        <div><h1>Dashboard overview</h1><p className="muted">Here’s what’s happening on campus today.</p></div>
        <span className="chip">This semester</span>
      </div>

      {stats && (
        <div className="kpis">
          <div className="card kpi"><span>Total reports</span><b>{stats.totalReports}</b><small style={{ color: "var(--found)" }}>+{stats.newThisWeek} this week</small></div>
          <div className="card kpi"><span>Pending claims</span><b>{pending.length}</b><small style={{ color: "var(--pending)" }}>Needs your review</small></div>
          <div className="card kpi"><span>Ready for pickup</span><b>{ready}</b><small style={{ color: "var(--blue)" }}><Link to="/admin/pickup">Open list</Link></small></div>
          <div className="card kpi"><span>Items returned</span><b>{stats.returnedThisSemester}</b><small style={{ color: "var(--found)" }}>This semester</small></div>
        </div>
      )}

      <div className="card panel">
        <div className="panel-head"><h2>Claims to review</h2><Badge status="pending" dot={false}>{pending.length} pending</Badge></div>
        {!pending.length && <EmptyState icon="check" title="No claims waiting" text="New claim requests will show up here." />}
        {pending.map((c) => {
          const ok = answersMatch(c.answer, c.item.answer);
          return (
            <div className="claim" key={c.id}>
              <div className="claim-top">
                <div><b>{c.item.title}</b><br /><span>Claim #{c.id} · {c.user.name} · {c.submitted}</span></div>
                <span className="muted small">Report #{c.itemId}</span>
              </div>
              <b>Question: {c.item.question}</b>
              <div className="compare">
                <div><span>Finder’s answer (private)</span><b>{c.item.answer}</b></div>
                <div className={ok ? "green" : "red"}><span>Claimant’s answer</span><b>{c.answer}</b></div>
              </div>
              {c.extra && <p className="muted small">Extra proof: {c.extra}</p>}
              <div className="claim-foot">
                <span className={"match" + (ok ? "" : " no")}>
                  <Icon name={ok ? "check" : "x"} size={16} stroke={2.4} />
                  {ok ? "Answers match" : "Answers don’t match"}{c.proof ? " · Proof attached" : ""}
                </span>
                <div className="row">
                  <button className="btn btn-danger" onClick={() => decide(c, "rejected")}>Reject</button>
                  <button className="btn btn-success" onClick={() => decide(c, "approved")}>Approve claim</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="admin-bottom">
        <div className="card panel">
          <div className="panel-head"><h2>New reports</h2><Link to="/browse" className="link small">View all <Icon name="arrowRight" size={14} /></Link></div>
          {newReports.map((i) => (
            <Link to={`/items/${i.id}`} className="report-row" key={i.id}>
              <div><b>{i.title}</b><span>{i.location} · {i.dateLabel}</span></div>
              <Badge status={i.type} dot={false} />
            </Link>
          ))}
        </div>
        <div className="card panel">
          <div className="panel-head"><h2>Where items are found</h2></div>
          <span className="hint">Reports this week</span>
          <div className="bars">
            {stats?.places.map((p) => (
              <div className="bar" key={p.name}>
                <span>{p.name}</span>
                <div className="bar-track"><i style={{ width: (p.count / maxPlace) * 100 + "%" }} /></div>
                <b>{p.count}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      {toast && <div className="toast" role="status"><Icon name="check" size={18} stroke={2.4} /> {toast}</div>}
    </AdminLayout>
  );
}
