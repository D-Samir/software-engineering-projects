import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import ItemCard from "../components/ItemCard";
import EmptyState from "../components/EmptyState";
import Badge from "../components/Badge";
import Icon from "../components/Icon";
import { api } from "../api/api";
import { useApi } from "../api/useApi";
import { CATEGORIES } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: item, error } = useApi(() => api.getItem(id), [id]);
  const { data: all } = useApi(() => api.getItems());

  if (error) {
    return (
      <Layout>
        <div className="container" style={{ paddingTop: 48 }}>
          <div className="card"><EmptyState title="This item isn’t here anymore" text="It may have been returned to its owner or removed." action={<Link to="/browse" className="btn btn-primary">Browse items</Link>} /></div>
        </div>
      </Layout>
    );
  }
  if (!item) return <Layout><div className="container" style={{ padding: 48 }}>Loading...</div></Layout>;

  const found = item.type === "found";
  const category = CATEGORIES.find((c) => c.id === item.category);
  const mine = user && item.reporterId === user.id;
  const similar = (all || []).filter((i) => i.id !== item.id && i.type === "found" && i.status !== "returned").slice(0, 4);

  return (
    <Layout>
      <div className="container">
        <nav className="crumbs">
          <Link to="/browse">Browse items</Link> <Icon name="chevronRight" size={14} />
          <Link to="/browse">{category?.name}</Link> <Icon name="chevronRight" size={14} />
          <span>{item.title}</span>
        </nav>

        <div className="details">
          <div>
            <div className="details-img" style={{ background: item.tint, color: item.tone }}>
              <Badge status={item.type} />
              <span className="tag-hole" />
              {item.photo ? <img src={item.photo} alt={item.title} className="tag-photo" /> : <Icon name={item.icon} size={150} stroke={1} />}
            </div>
            <div className="thumbs">
              {[item.icon, "box", "image"].map((n, i) => (
                <span key={n} className={"thumb" + (i === 0 ? " on" : "")} style={{ background: item.tint, color: item.tone }}><Icon name={n} size={26} stroke={1.5} /></span>
              ))}
            </div>
          </div>

          <div className="details-info">
            <div className="row"><Badge status={item.type} /> <span className="muted small">Report #{item.id}</span></div>
            <h1>{item.title}</h1>
            <p className="desc">{item.description}</p>

            <div className="facts">
              <div className="fact"><Icon name="pin" /><div><span>{found ? "Found at" : "Last seen at"}</span><b>{item.location}</b></div></div>
              <div className="fact"><Icon name="clock" /><div><span>Date</span><b>{item.dateLabel}</b></div></div>
              <div className="fact"><Icon name="box" /><div><span>Category</span><b>{category?.name}</b></div></div>
              <div className="fact"><Icon name="pin" /><div><span>{found ? "Where to collect" : "If you found it"}</span><b>{found ? "Student Affairs, Building A" : "Hand it in at Building A"}</b></div></div>
            </div>

            <div className="note">
              <Icon name="shield" size={22} />
              {found
                ? <div><b>Ownership check</b><p>To claim this item you’ll answer a question set by the person who found it.</p></div>
                : <div><b>Found this item?</b><p>Report it as found and hand it in to Student Affairs. We’ll let the owner know.</p></div>}
            </div>

            <div className="details-actions">
              {mine ? (
                <Link to="/account" className="btn btn-primary btn-lg">This is your report</Link>
              ) : found ? (
                <button className="btn btn-primary btn-lg" onClick={() => navigate(`/items/${item.id}/claim`)} disabled={item.status === "returned"}>
                  {item.status === "returned" ? "Already returned" : "This is mine, claim it"}
                </button>
              ) : (
                <button className="btn btn-primary btn-lg" onClick={() => navigate(`/report?type=found&title=${encodeURIComponent(item.title)}&category=${item.category}`)}>I found this item</button>
              )}
              <button className="btn btn-ghost btn-lg"><Icon name="flag" size={18} /> Report a problem</button>
            </div>

            {item.reporter && (
              <div className="reporter">
                <span className="avatar">{item.reporter.initials}</span>
                <div><b>Reported by {item.reporter.short}</b><span>{item.reporter.major}, {item.reporter.year}.{found && item.reporter.returned ? ` Has returned ${item.reporter.returned} items.` : ""}</span></div>
              </div>
            )}
          </div>
        </div>

        <section className="section">
          <div className="section-head"><h2>Similar items</h2><Link to="/browse" className="btn btn-ghost">View all</Link></div>
          <div className="grid-4">{similar.map((s) => <ItemCard key={s.id} item={s} />)}</div>
        </section>
      </div>
    </Layout>
  );
}
