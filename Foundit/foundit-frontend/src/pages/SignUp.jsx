import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { AuthSide } from "./Login";

export default function SignUp() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", agree: false });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.agree) return setError("Please agree to the campus lost & found rules.");
    setError(""); setBusy(true);
    try {
      await register(form.name.trim(), form.email.trim().toLowerCase(), form.password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <div className="container">
        <div className="card auth-card">
          <form className="auth-form" onSubmit={submit}>
            <h1>Create your account</h1>
            <p>Use your university email to get started.</p>
            {error && <div className="form-error">{error}</div>}
            <label className="field">
              <span className="label">Full name</span>
              <input className="input" value={form.name} onChange={set("name")} placeholder="Mariam Saleh" autoComplete="name" />
            </label>
            <label className="field">
              <span className="label">University email</span>
              <input className="input" type="email" value={form.email} onChange={set("email")} placeholder="name@university.edu" autoComplete="email" />
            </label>
            <label className="field">
              <span className="label">Password</span>
              <input className="input" type="password" value={form.password} onChange={set("password")} placeholder="At least 6 characters" autoComplete="new-password" />
            </label>
            <label className="check"><input type="checkbox" checked={form.agree} onChange={set("agree")} /> I agree to the campus lost & found rules</label>
            <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
            <p className="muted small">Already have an account? <Link to="/login" className="link">Log in</Link></p>
          </form>
          <AuthSide />
        </div>
      </div>
    </Layout>
  );
}
