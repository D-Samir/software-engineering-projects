import { useState } from "react";
import AdminLayout from "../components/AdminLayout";
import Badge from "../components/Badge";
import Icon from "../components/Icon";
import EmptyState from "../components/EmptyState";
import { api } from "../api/api";
import { useApi } from "../api/useApi";

export default function AdminPickup() {
  const { data: claims, reload } = useApi(() => api.getClaims());
  const [toast, setToast] = useState("");
  const all = claims || [];
  const ready = all.filter((c) => c.status === "approved");
  const pending = all.filter((c) => c.status === "pending").length;
  const done = all.filter((c) => c.status === "returned");

  const markReturned = async (c) => {
    await api.updateClaim(c.id, "returned");
    setToast(`${c.item.title} marked as returned to ${c.user.name}.`);
    setTimeout(() => setToast(""), 3000);
    reload();
  };

  return (
    <AdminLayout pending={pending}>
      <div className="row between">
        <div><h1>Ready for pickup</h1><p className="muted">Approved claims waiting to be collected.</p></div>
        <Badge status="pending" dot={false}>{ready.length} ready</Badge>
      </div>

      <div className="card panel">
        {!ready.length && <EmptyState icon="box" title="Nothing waiting for pickup" text="When you approve a claim, it shows up here until the student collects it." />}
        {ready.map((c) => (
          <div className="claim" key={c.id}>
            <div className="claim-top">
              <div><b>{c.item.title}</b><br /><span>Claim #{c.id} · {c.user.name} · {c.submitted}</span></div>
              <span className="muted small">Report #{c.itemId}</span>
            </div>
            <b>Pickup at Student Affairs, Ground floor, Building A</b>
            <div className="compare">
              <div><span>Item location</span><b>{c.shelf}</b></div>
              <div className="green"><span>Collect from</span><b>{c.user.name}, check student ID</b></div>
            </div>
            <div className="claim-foot">
              <span className="match"><Icon name="check" size={16} stroke={2.4} /> Approved · Student notified</span>
              <button className="btn btn-success" onClick={() => markReturned(c)}>Mark as returned</button>
            </div>
          </div>
        ))}
      </div>

      {!!done.length && (
        <div className="card panel">
          <div className="panel-head"><h2>Returned today</h2></div>
          {done.map((c) => (
            <div className="report-row" key={c.id}>
              <div><b>{c.item.title}</b><span>{c.user.name} · Claim #{c.id}</span></div>
              <Badge status="returned" dot={false} />
            </div>
          ))}
        </div>
      )}

      {toast && <div className="toast" role="status"><Icon name="check" size={18} stroke={2.4} /> {toast}</div>}
    </AdminLayout>
  );
}
