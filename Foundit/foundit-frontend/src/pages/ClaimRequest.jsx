import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import ItemCard from "../components/ItemCard";
import Icon from "../components/Icon";
import { api } from "../api/api";
import { useApi } from "../api/useApi";
import { useAuth } from "../context/AuthContext";

export default function ClaimRequest() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const { data: item } = useApi(() => api.getItem(id), [id]);
  const [answer, setAnswer] = useState("");
  const [extra, setExtra] = useState("");
  const [proof, setProof] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!item) return <Layout><div className="container" style={{ padding: 48 }}>Loading...</div></Layout>;

  const submit = async (e) => {
    e.preventDefault();
    if (!answer.trim()) return setError("Answer the finder’s question first.");
    if (!confirm) return setError("Please confirm the item belongs to you.");
    setError(""); setBusy(true);
    await api.createClaim(item.id, user.id, answer.trim(), extra.trim());
    navigate("/claim/sent", { state: { item } });
  };

  return (
    <Layout>
      <div className="container" style={{ maxWidth: 1100 }}>
        <div className="page-head">
          <Link to={`/items/${item.id}`} className="back-link"><Icon name="arrowLeft" size={16} /> Back to item</Link>
          <h1>Claim this item</h1>
          <p>Answer the finder’s question. An admin compares your answers and replies within one working day.</p>
        </div>

        <div className="form-layout">
          <form className="card form-card" onSubmit={submit}>
            <div className="stepper">
              <span className="st done"><i><Icon name="check" size={14} stroke={3} /></i>Item</span><span className="ln done" />
              <span className="st now"><i>2</i>Ownership</span><span className="ln" />
              <span className="st"><i>3</i>Pickup</span>
            </div>

            <div className="question-box">
              <Icon name="shield" size={22} />
              <div><span>Question from the finder</span><b>{item.question || "Describe something only the owner would know."}</b></div>
            </div>

            {error && <div className="form-error">{error}</div>}

            <label className="field">
              <span className="label">Your answer</span>
              <input className="input" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer" autoFocus />
            </label>
            <label className="field">
              <span className="label">Anything else that proves it’s yours? <em>Optional</em></span>
              <textarea className="textarea" value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="e.g. a scratch, a name inside, what was in it" />
            </label>
            <div className="field">
              <span className="label">Proof of purchase <em>Optional</em></span>
              <div className="dropzone row-style" onClick={() => fileRef.current.click()}>
                <Icon name="upload" size={22} />
                <div><b>{proof ? proof : "Upload a receipt or an old photo with the item"}</b><br /><span className="small">PNG, JPG or PDF, up to 5 MB</span></div>
              </div>
              <input ref={fileRef} type="file" accept="image/*,.pdf" hidden onChange={(e) => setProof(e.target.files[0]?.name || "")} />
            </div>
            <label className="check"><input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} /> I confirm this item belongs to me. False claims are reported to Student Affairs.</label>

            <div className="form-foot">
              <Link to={`/items/${item.id}`} className="btn btn-ghost btn-lg">Cancel</Link>
              <button className="btn btn-primary btn-lg" disabled={busy}>{busy ? "Sending..." : "Send claim request"}</button>
            </div>
          </form>

          <aside style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <ItemCard item={item} />
            <div className="card side-card">
              <h3 style={{ fontSize: 17 }}>What happens next</h3>
              <div className="timeline">
                <div className="tl on"><i /><div><b>Claim sent</b><span>Today</span></div></div>
                <div className="tl"><i /><div><b>Admin review</b><span>Within 1 working day</span></div></div>
                <div className="tl"><i /><div><b>Pick up</b><span>Bring your student ID</span></div></div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
