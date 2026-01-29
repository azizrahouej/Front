import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function Dashboard() {
  const { user, companyId,companyName, roleName, logout, switchCompany, companies } = useAuth();
  const [target, setTarget] = useState("");

  const canSwitch = roleName?.toLowerCase() === "owner";

  const doSwitch = async () => {
    if (!target) return;
    await switchCompany(target);
    window.location.reload();
  };

  return (
    <div style={{ maxWidth: 820, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Dashboard</h2>
      <p><b>User:</b> {user?.fullName} ({user?.email})</p>
<p><b>Company:</b> {companyName}</p>
      <p><b>Role:</b> {roleName}</p>

      <button onClick={logout} style={{ padding: 10 }}>Logout</button>

      {canSwitch && (
        <div style={{ marginTop: 20 }}>
          <h3>Switch company (Owner only)</h3>
          <select value={target} onChange={(e)=>setTarget(e.target.value)} style={{ padding: 10 }}>
            <option value="">-- choose --</option>
            {companies.map((c) => (
             <option key={c.companyId} value={c.companyId}>
  {c.companyName || c.companyId} ({c.roleName})
</option>

            ))}
          </select>
          <button onClick={doSwitch} style={{ padding: 10, marginLeft: 8 }}>Switch</button>
        </div>
      )}
    </div>
  );
}
