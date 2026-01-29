import React, { createContext, useContext, useMemo, useState } from "react";
import { authApi } from "../api/auth.api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });
  const [companies, setCompanies] = useState(() => {
    const raw = localStorage.getItem("companies");
    return raw ? JSON.parse(raw) : [];
  });
const [companyId, setCompanyId] = useState(() => localStorage.getItem("companyId") || "");
const [companyName, setCompanyName] = useState(() => localStorage.getItem("companyName") || "");
  const [roleName, setRoleName] = useState(() => localStorage.getItem("roleName") || "");

  const refreshToken = () => localStorage.getItem("refreshToken");
  const accessToken = () => localStorage.getItem("accessToken");

  const saveLogin = (res) => {
    localStorage.setItem("refreshToken", res.refreshToken);
    localStorage.setItem("user", JSON.stringify(res.user));
    localStorage.setItem("companies", JSON.stringify(res.companies || []));
    setUser(res.user);
    setCompanies(res.companies || []);
  };

const saveCompanySession = (res) => {
  localStorage.setItem("accessToken", res.accessToken);
  localStorage.setItem("companyId", res.companyId);
  localStorage.setItem("companyName", res.companyName || "");
  localStorage.setItem("roleName", res.role?.name || "");

  setCompanyId(res.companyId);
  setCompanyName(res.companyName || "");
  setRoleName(res.role?.name || "");
};



  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("companyId");
    localStorage.removeItem("roleName");
    localStorage.removeItem("user");
    localStorage.removeItem("companies");
    setUser(null);
    setCompanies([]);
    setCompanyId("");
    setRoleName("");
  };

  const login = async (email, password) => {
    const { data } = await authApi.login({ email, password });
    saveLogin(data);
    return data;
  };

  const selectCompany = async (companyId) => {
    const rt = refreshToken();
    if (!rt) throw new Error("No refresh token");
    const { data } = await authApi.selectCompany({ refreshToken: rt, companyId });
    saveCompanySession(data);
    return data;
  };

  const switchCompany = async (targetCompanyId) => {
    // requires access token already set (owner only)
    const { data } = await authApi.switchCompany({ targetCompanyId });
    saveCompanySession(data);
    return data;
  };

  const value = useMemo(
    () => ({
      user,
      companies,
      companyId,
      roleName,
      companyName,
      accessToken: accessToken(),
      refreshToken: refreshToken(),
      login,
      selectCompany,
      switchCompany,
      logout,
    }),
    [user, companies, companyId, companyName,roleName],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
