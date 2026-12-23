import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export function AuthSide() {
  return (
    <div className="auth-side">
      <h2>A little kindness.<br />A lot less lost.</h2>
      <blockquote>“I thought my headphones were gone for good. Someone found them in the library, and I had them back the very next day.”</blockquote>
      <div className="auth-person">
        <span className="avatar">LA</span>
        <div><b>Lina A.</b><span>Engineering, 3rd year</span></div>
      </div>
    </div>
  );
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("mariam.s@university.edu");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const user = await login(email.trim(), password);
      navigate(user.role === "admin" ? "/admin" : location.state?.from || "/", { replace: true });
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
            <h1>Welcome back</h1>
            <p>Your campus. Your community. Your things.</p>
            {error && <div className="form-error">{error}</div>}
            <label className="field">
              <span className="label">University email</span>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </label>
            <label className="field">
              <span className="label">Password</span>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" autoComplete="current-password" />
            </label>
            <div className="row between">
              <label className="check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
              <a className="link small" href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
            </div>
            <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Logging in..." : "Log in"}</button>
            <p className="muted small">New to FoundIt? <Link to="/signup" className="link">Create an account</Link></p>
            <p className="hint">Demo accounts: mariam.s@university.edu / 123456 (student), admin@university.edu / admin123 (admin).</p>
          </form>
          <AuthSide />
        </div>
      </div>
    </Layout>
  );
}
