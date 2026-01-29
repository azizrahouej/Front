import React, { useState } from "react";
import { authApi } from "../api/auth.api";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterOwner() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    try {
      const { data } = await authApi.registerOwner({ fullName, email, password });
      setMsg(data.message);
      setTimeout(() => nav("/login"), 900);
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Register Owner</h2>
      <form onSubmit={submit}>
        <label>Full name</label>
        <input value={fullName} onChange={(e)=>setFullName(e.target.value)} style={{ width:"100%", padding:10, margin:"6px 0 12px" }} />
        <label>Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} style={{ width:"100%", padding:10, margin:"6px 0 12px" }} />
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} style={{ width:"100%", padding:10, margin:"6px 0 12px" }} />
        <button style={{ width:"100%", padding:10 }}>Create account</button>
      </form>
      {msg && <p style={{ color: "green" }}>{msg}</p>}
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      <p><Link to="/login">Login</Link></p>
    </div>
  );
}
