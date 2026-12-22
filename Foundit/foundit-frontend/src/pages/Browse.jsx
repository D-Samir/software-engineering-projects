import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import ItemCard from "../components/ItemCard";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import { api, USE_MOCK } from "../api/api";
import { useApi } from "../api/useApi";
import { CATEGORIES, LOCATIONS } from "../data/mockData";

const PER_PAGE = 6;
// Demo data is dated Nov 2026, so "today" is fixed in demo mode
const NOW = USE_MOCK ? new Date("2026-11-24T23:59") : new Date();
const DAYS = { today: 1, week: 7, month: 31 };
const DATE_LABEL = { today: "Today", week: "This week", month: "This month" };

export default function Browse() {
  const [params] = useSearchParams();
  const { data: items, loading } = useApi(() => api.getItems());
  const [q, setQ] = useState(params.get("q") || "");
  const [type, setType] = useState(params.get("type") || "all");
  const [cats, setCats] = useState([]);
  const [loc, setLoc] = useState(params.get("location") || "");
  const [date, setDate] = useState("");
  const [sort, setSort] = useState("new");
  const [page, setPage] = useState(1);

  const open = (items || []).filter((i) => i.status !== "returned");
  const countFor = (cat) => open.filter((i) => i.category === cat && (type === "all" || i.type === type)).length;

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return open
      .filter((i) => type === "all" || i.type === type)
      .filter((i) => !cats.length || cats.includes(i.category))
      .filter((i) => !loc || i.location === loc)
      .filter((i) => !date || (NOW - new Date(i.date)) / 864e5 <= DAYS[date])
      .filter((i) => !term || (i.title + " " + i.description + " " + i.location).toLowerCase().includes(term))
      .sort((a, b) => (sort === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }, [items, q, type, cats, loc, date, sort]); // eslint-disable-line react-hooks/exhaustive-deps

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const reset = (fn) => (v) => { fn(v); setPage(1); };
  const toggleCat = (id) => reset(setCats)(cats.includes(id) ? cats.filter((c) => c !== id) : [...cats, id]);
  const clearAll = () => { setType("all"); setCats([]); setLoc(""); setDate(""); setQ(""); setPage(1); };

  const chips = [
    type !== "all" && { label: type === "lost" ? "Lost" : "Found", clear: () => reset(setType)("all") },
    ...cats.map((c) => ({ label: CATEGORIES.find((x) => x.id === c).name, clear: () => toggleCat(c) })),
    loc && { label: loc, clear: () => reset(setLoc)("") },
    date && { label: DATE_LABEL[date], clear: () => reset(setDate)("") },
  ].filter(Boolean);

  const summary = `Showing ${results.length} ${type === "all" ? "" : type + " "}item${results.length === 1 ? "" : "s"}${date ? " reported " + DATE_LABEL[date].toLowerCase() : ""}`;

  return (
    <Layout>
      <div className="container">
        <div className="browse-top">
          <div>
            <h1>Browse items</h1>
            <p className="muted">{summary}</p>
          </div>
          <form className="search-box" onSubmit={(e) => { e.preventDefault(); setPage(1); }}>
            <Icon name="search" />
            <input value={q} onChange={(e) => reset(setQ)(e.target.value)} placeholder="Search by name or description" aria-label="Search" />
            <button className="btn btn-dark btn-sm">Search</button>
          </form>
        </div>

        <div className="chips-row">
          {chips.map((c) => (
            <button key={c.label} className="chip" onClick={c.clear}>
              {c.label} <span className="chip-x"><Icon name="x" size={14} stroke={2.4} /></span>
            </button>
          ))}
          <label className="chip" style={{ marginLeft: "auto" }}>
            <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ border: 0, outline: 0, background: "transparent", fontWeight: 700, cursor: "pointer" }}>
              <option value="new">Sort: Newest first</option>
              <option value="old">Sort: Oldest first</option>
            </select>
          </label>
        </div>

        <div className="browse-grid">
          <aside className="card filters">
            <div className="row between">
              <h3>Filters</h3>
              <button className="link small" onClick={clearAll}>Clear all</button>
            </div>
            <div className="filter-group">
              <b>Type</b>
              <div className="seg">
                {["all", "lost", "found"].map((t) => (
                  <button key={t} className={type === t ? "on" : ""} onClick={() => reset(setType)(t)}>
                    {t === "all" ? "All" : t === "lost" ? "Lost" : "Found"}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <b>Category</b>
              {CATEGORIES.map((c) => (
                <label key={c.id} className="cat-row">
                  <input type="checkbox" checked={cats.includes(c.id)} onChange={() => toggleCat(c.id)} />
                  {c.name} <em>{countFor(c.id)}</em>
                </label>
              ))}
            </div>
            <div className="filter-group">
              <b>Location</b>
              <div className="input-icon">
                <Icon name="pin" size={18} />
                <select className="select" value={loc} onChange={(e) => reset(setLoc)(e.target.value)}>
                  <option value="">Any building</option>
                  {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <div className="filter-group">
              <b>Date</b>
              <div className="row" style={{ flexWrap: "wrap", gap: 10 }}>
                {Object.keys(DATE_LABEL).map((d) => (
                  <button key={d} className={"chip" + (date === d ? " on" : "")} onClick={() => reset(setDate)(date === d ? "" : d)}>{DATE_LABEL[d]}</button>
                ))}
              </div>
            </div>
          </aside>

          <section>
            {!loading && !shown.length ? (
              <div className="card">
                <EmptyState icon="search" title="No items match your filters" text="Try another category or a wider date range. If you lost something, report it and we’ll let you know when it turns up."
                  action={<button className="btn btn-ghost" onClick={clearAll}>Clear filters</button>} />
              </div>
            ) : (
              <div className="grid-3">{shown.map((item) => <ItemCard key={item.id} item={item} />)}</div>
            )}
            {pages > 1 && (
              <div className="pager">
                <button onClick={() => setPage(Math.max(1, page - 1))} aria-label="Previous page"><Icon name="arrowLeft" size={18} /></button>
                {Array.from({ length: pages }, (_, i) => (
                  <button key={i} className={page === i + 1 ? "on" : ""} onClick={() => setPage(i + 1)}>{i + 1}</button>
                ))}
                <button onClick={() => setPage(Math.min(pages, page + 1))} aria-label="Next page"><Icon name="arrowRight" size={18} /></button>
              </div>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
}
