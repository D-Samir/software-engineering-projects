import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import ItemCard from "../components/ItemCard";
import Icon from "../components/Icon";
import { api } from "../api/api";
import { useApi } from "../api/useApi";
import { LOCATIONS } from "../data/mockData";

const STEPS = [
  ["Report it", "Tell us what’s missing, and where. A photo helps, but it isn’t required."],
  ["Get matched", "When a found item looks like yours, let us know, we notify you right away."],
  ["Prove it’s yours", "Answer a question only the owner would know, like what’s inside or a scratch on it."],
  ["Pick it up", "Once approved, collect it from Student Affairs with your student ID."],
];

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: items } = useApi(() => api.getItems());
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");

  useEffect(() => {
    if (location.hash === "#how-it-works") document.getElementById("how-it-works")?.scrollIntoView();
  }, [location]);

  const open = (items || []).filter((i) => i.status !== "returned");
  const recent = open.filter((i) => tab === "all" || i.type === tab).slice(0, 4);
  const heroCards = open.filter((i) => i.id === "IT-2033" || i.id === "IT-2041");

  const search = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (loc) params.set("location", loc);
    navigate("/browse?" + params.toString());
  };

  return (
    <Layout>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>Lost something on campus? Someone may have already found it.</h1>
            <p className="hero-lead">Search items students handed in, or report what you lost or found. Everything is collected at Student Affairs in Building A.</p>
            <form className="hero-search" onSubmit={search}>
              <Icon name="search" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search items, e.g. calculator..." aria-label="Search items" />
              <select value={loc} onChange={(e) => setLoc(e.target.value)} aria-label="Location">
                <option value="">All locations</option>
                {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
              </select>
              <button className="btn btn-dark">Search</button>
            </form>
            <div className="hero-actions">
              <button className="action-card" onClick={() => navigate("/report?type=lost")}>
                <span className="action-icon" style={{ background: "var(--lost-50)", color: "var(--lost)" }}><Icon name="search" size={22} /></span>
                <span><b>I lost something</b><span>Post a report and get notified on a match</span></span>
              </button>
              <button className="action-card" onClick={() => navigate("/report?type=found")}>
                <span className="action-icon" style={{ background: "var(--found-50)", color: "var(--found)" }}><Icon name="plug" size={22} /></span>
                <span><b>I found something</b><span>Help it get back to its owner</span></span>
              </button>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            {heroCards.map((item, i) => <ItemCard key={item.id} item={item} small className={i === 0 ? "c1" : "c2"} />)}
          </div>
        </div>
      </section>

      <div className="container">
        <section className="section">
          <div className="section-head">
            <h2>Recently reported</h2>
            <div className="row">
              <div className="tabs">
                {["all", "lost", "found"].map((t) => (
                  <button key={t} className={"tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>
                    {t === "all" ? "All" : t === "lost" ? "Lost" : "Found"}
                  </button>
                ))}
              </div>
              <Link to="/browse" className="btn btn-ghost">View all items</Link>
            </div>
          </div>
          <div className="grid-4">{recent.map((item) => <ItemCard key={item.id} item={item} />)}</div>
        </section>

        <section className="section" id="how-it-works">
          <div className="section-head"><h2>How it works</h2></div>
          <div className="steps">
            {STEPS.map(([title, text], i) => (
              <div className="step" key={title}>
                <span className="step-num">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="band">
          <div>
            <h2>128 items back with their owners this semester</h2>
            <p>Most claims are approved within one working day.</p>
          </div>
          <Link to="/report" className="btn btn-lg"><Icon name="plus" size={18} stroke={2.2} /> Report an item</Link>
        </section>
      </div>
    </Layout>
  );
}
