import { useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import Icon from "../components/Icon";
import { api } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { CATEGORIES, LOCATIONS } from "../data/mockData";

// card colours per category
const LOOK = {
  electronics: ["#ECEEFE", "#4A5BE0"], cards: ["#FDF0E1", "#C77A22"], bags: ["#EEEBF8", "#6B57C9"],
  keys: ["#FCECEB", "#C8433E"], bottles: ["#E3F3FA", "#2B8DB8"], study: ["#EFEFF4", "#5A6075"], other: ["#E7EDF5", "#46699B"],
};
const today = new Date().toISOString().slice(0, 10);

export default function ReportItem() {
  const [params] = useSearchParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [type, setType] = useState(params.get("type") === "lost" ? "lost" : "found");
  const [form, setForm] = useState({
    title: params.get("title") || "", category: params.get("category") || "", description: "",
    location: "", date: today, photo: "", question: "", answer: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const found = type === "found";

  const pickPhoto = (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return setError("Photo must be 5 MB or smaller.");
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.category || !form.location) return setError("Add the item name, category and location.");
    if (found && (!form.question || !form.answer)) return setError("Add an ownership question and its answer so only the real owner can claim it.");
    setError(""); setBusy(true);
    const cat = CATEGORIES.find((c) => c.id === form.category);
    const [tint, tone] = LOOK[form.category];
    const d = new Date(form.date + "T12:00");
    const item = await api.createItem({
      type, title: form.title, category: form.category, icon: cat.icon, tint, tone,
      description: form.description || "No description yet.", location: form.location,
      date: form.date + "T12:00", dateLabel: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      photo: form.photo || undefined, private: form.category === "cards",
      ...(found ? { question: form.question, answer: form.answer } : {}),
    }, user.id);
    navigate("/report/posted", { state: { item } });
  };

  return (
    <Layout>
      <div className="container" style={{ maxWidth: 1100 }}>
        <div className="page-head">
          <Link to="/browse" className="back-link"><Icon name="arrowLeft" size={16} /> Back to browse</Link>
          <h1>Report an item</h1>
          <p>Lost something or found something? Let your campus know.</p>
        </div>

        <div className="form-layout">
          <form className="card form-card" onSubmit={submit}>
            <div className="field">
              <span className="label" style={{ fontSize: 16 }}>What would you like to report?</span>
              <div className="choice-grid">
                <button type="button" className={"choice lost" + (!found ? " on" : "")} onClick={() => setType("lost")}>
                  <Icon name="search" size={24} /><span><b>I lost something</b><span>I’m looking for my item</span></span>
                </button>
                <button type="button" className={"choice found" + (found ? " on" : "")} onClick={() => setType("found")}>
                  <Icon name="plug" size={24} /><span><b>I found something</b><span>I want to return an item</span></span>
                </button>
              </div>
            </div>

            {error && <div className="form-error">{error}</div>}

            <label className="field">
              <span className="label">Item name</span>
              <input className="input" value={form.title} onChange={set("title")} placeholder="e.g. Blue water bottle" />
            </label>
            <label className="field">
              <span className="label">Category</span>
              <select className="select" value={form.category} onChange={set("category")}>
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="field">
              <span className="label">Description</span>
              <textarea className="textarea" value={form.description} onChange={set("description")} placeholder="Describe the item, its colour, brand, and anything distinctive." />
            </label>
            <div className="two-col">
              <label className="field">
                <span className="label">{found ? "Location" : "Last seen at"}</span>
                <select className="select" value={form.location} onChange={set("location")}>
                  <option value="">Select a building</option>
                  {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </label>
              <label className="field">
                <span className="label">{found ? "Date found" : "Date lost"}</span>
                <input className="input" type="date" value={form.date} max={today} onChange={set("date")} />
              </label>
            </div>

            <div className="field">
              <span className="label">Photo <em>Optional</em></span>
              <div className="dropzone" onClick={() => fileRef.current.click()}
                onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pickPhoto(e.dataTransfer.files[0]); }}>
                {form.photo ? <img src={form.photo} alt="Preview" /> : <Icon name="upload" size={24} />}
                <b>{form.photo ? "Change photo" : "Click to upload or drag and drop"}</b>
                <span className="small">PNG or JPG, up to 5 MB. A clear photo helps.</span>
              </div>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg" hidden onChange={(e) => pickPhoto(e.target.files[0])} />
            </div>

            {found && (
              <div className="owner-section">
                <div>
                  <h3>Help us find the real owner</h3>
                  <p className="muted small">Ask a question only the owner would know. Your answer stays private.</p>
                </div>
                <label className="field">
                  <span className="label">Ownership question</span>
                  <input className="input" value={form.question} onChange={set("question")} placeholder="e.g. What sticker is on the back?" />
                </label>
                <label className="field">
                  <span className="label">Your answer (private)</span>
                  <input className="input" value={form.answer} onChange={set("answer")} placeholder="e.g. A small yellow star sticker" />
                </label>
                <div className="note"><Icon name="shield" size={20} /><p>Don’t include the answer in the public description or photo.</p></div>
              </div>
            )}

            <div className="form-foot">
              <button type="button" className="btn btn-ghost btn-lg" onClick={() => navigate(-1)}>Cancel</button>
              <button className="btn btn-primary btn-lg" disabled={busy}>{busy ? "Posting..." : "Post report"}</button>
            </div>
          </form>

          <aside className="card side-card">
            <h3>A good report helps</h3>
            <div><b>Be specific</b><p>Add the brand, colour, and any distinctive details.</p></div>
            <div><b>Keep one detail private</b><p>Save a hidden detail for the ownership check.</p></div>
            <div><b>Hand it in</b><p>Bring found items to Student Affairs, Building A.</p></div>
            <div className="side-info"><b>Student Affairs</b><span>Ground floor, Building A</span><span>Sun–Thu, 9 AM–4 PM</span></div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
