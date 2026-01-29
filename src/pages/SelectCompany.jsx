import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { companyApi } from "../api/company.api";
import { useNavigate } from "react-router-dom";

export default function SelectCompany() {
  const { companies, selectCompany, refreshToken } = useAuth();
  const [selected, setSelected] = useState(companies?.[0]?.companyId || "");
  const [err, setErr] = useState("");
  const [name, setName] = useState("");
  const nav = useNavigate();

  const doSelect = async () => {
    setErr("");
    try {
      if (!selected) throw new Error("Choose company");
const selectedCompany = companies.find(c => c.companyId === selected);
await selectCompany(selectedCompany.companyId);

// خزّن الاسم
localStorage.setItem("companyName", selectedCompany.companyName);
      nav("/dashboard");
    } catch (e) {
      setErr(e?.response?.data?.message || e.message || "Error");
    }
  };

  const createCompany = async () => {
    setErr("");
    try {
      if (!name.trim()) throw new Error("Company name required");
      const { data } = await companyApi.createCompany({
        refreshToken,
        name: name.trim(),
        currency: "TND",
      });
      // backend returns accessToken + companyId
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("companyId", data.companyId);
      localStorage.setItem("roleName", data.role?.name || "");
      nav("/dashboard");
    } catch (e) {
      setErr(e?.response?.data?.message || e.message || "Error");
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Select company</h2>

      {companies?.length > 0 ? (
        <>
          <select value={selected} onChange={(e)=>setSelected(e.target.value)} style={{ width:"100%", padding:10 }}>
            <option value="">-- choose --</option>
            {companies.map((c) => (
              <option key={c.companyId} value={c.companyId}>
  {c.companyName || c.companyId} ({c.roleName})
</option>

            ))}
          </select>
          <button onClick={doSelect} style={{ width:"100%", padding:10, marginTop:12 }}>
            Continue
          </button>
        </>
      ) : (
        <p>No companies yet. Create one below.</p>
      )}

      <hr style={{ margin: "20px 0" }} />

      <h3>Create company</h3>
      <input
        placeholder="Company name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        style={{ width:"100%", padding:10, margin:"6px 0 12px" }}
      />
      <button onClick={createCompany} style={{ width:"100%", padding:10 }}>
        Create & enter
      </button>

      {err && <p style={{ color:"crimson" }}>{err}</p>}
    </div>
  );
}
