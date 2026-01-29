import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await login(email, password);
      // if he has companies, go select; else go dashboard (we will show create company later)
      nav("/select-company");
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} style={{ width:"100%", padding:10, margin:"6px 0 12px" }} />
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} style={{ width:"100%", padding:10, margin:"6px 0 12px" }} />
        <button style={{ width:"100%", padding:10 }}>Login</button>
      </form>
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      <p><Link to="/register">Register owner</Link></p>
    </div>
  );
}
