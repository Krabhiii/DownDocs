import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Auth({ mode }) {
  const isSignup = mode === "signup";
  const { signup, signin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isSignup) await signup(form);
      else await signin({ email: form.email, password: form.password });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally { setLoading(false); }
  }

  return (
    <section className="auth-card">
      <h1>{isSignup ? "Create an account" : "Welcome back"}</h1>
      <p className="muted">{isSignup ? "Sign up to get the PDF upload option." : "Sign in to upload PDFs."}</p>
      <form onSubmit={submit} className="form">
        {isSignup && <label>Full name<input name="name" value={form.name} onChange={update} required /></label>}
        <label>Email<input name="email" type="email" value={form.email} onChange={update} required /></label>
        <label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={update} required /></label>
        {error && <p className="error">{error}</p>}
        <button className="button button-primary full" disabled={loading}>{loading ? "Please wait..." : isSignup ? "Create account" : "Sign in"}</button>
      </form>
      <p className="switch-auth">{isSignup ? "Already have an account?" : "New here?"} <Link to={isSignup ? "/signin" : "/signup"}>{isSignup ? "Sign in" : "Create account"}</Link></p>
    </section>
  );
}
