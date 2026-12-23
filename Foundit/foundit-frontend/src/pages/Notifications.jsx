import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Icon from "../components/Icon";
import EmptyState from "../components/EmptyState";
import { api } from "../api/api";
import { useApi } from "../api/useApi";
import { useAuth } from "../context/AuthContext";

const KIND = {
  claim: ["clock", "var(--blue-50)", "var(--blue)"],
  match: ["search", "var(--blue-50)", "var(--blue)"],
  report: ["bell", "var(--blue-50)", "var(--blue)"],
  approved: ["check", "var(--found-50)", "var(--found)"],
  returned: ["check", "var(--found-50)", "var(--found)"],
  rejected: ["x", "var(--lost-50)", "var(--lost)"],
  welcome: ["shield", "var(--found-50)", "var(--found)"],
};

export default function Notifications() {
  const { user } = useAuth();
  const { data, reload } = useApi(() => api.getNotifications(user.id), [user.id]);
  const [tab, setTab] = useState("all");
  const list = (data || []).filter((n) => tab === "all" || n.unread);
  const unread = (data || []).filter((n) => n.unread).length;
  const groups = ["Today", "Earlier"].map((g) => [g, list.filter((n) => n.group === g)]).filter(([, l]) => l.length);

  const markAll = async () => { await api.markAllRead(user.id); reload(); };

  return (
    <Layout>
      <div className="container notif-wrap">
        <div className="page-head row between">
          <div><h1>Notifications</h1><p>All your matches, claims, and campus updates.</p></div>
          <button className="btn btn-ghost link" onClick={markAll} disabled={!unread}>Mark all as read</button>
        </div>
        <div className="tabs">
          <button className={"tab" + (tab === "all" ? " on" : "")} onClick={() => setTab("all")}>All updates</button>
          <button className={"tab" + (tab === "unread" ? " on" : "")} onClick={() => setTab("unread")}>Unread ({unread})</button>
        </div>

        {!groups.length && (
          <div className="card" style={{ marginTop: 28 }}>
            <EmptyState icon="bell" title="You’re all caught up" text="New matches and claim updates will show up here." />
          </div>
        )}
        {groups.map(([group, items]) => (
          <div className="notif-group" key={group}>
            <b>{group}</b>
            <div className="card" style={{ overflow: "hidden" }}>
              {items.map((n) => {
                const [icon, bg, fg] = KIND[n.kind] || KIND.report;
                return (
                  <Link to={n.link} key={n.id} className={"notif" + (n.unread ? " unread" : "")}>
                    <span className="notif-icon" style={{ background: bg, color: fg }}><Icon name={icon} size={20} /></span>
                    <div><b>{n.title}</b><p>{n.text}</p><time>{n.time}</time></div>
                    {n.unread && <span className="udot" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
