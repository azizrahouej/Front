import { http } from "./http";

export const authApi = {
  registerOwner: (payload) => http.post("/auth/register-owner", payload),
  login: (payload) => http.post("/auth/login", payload),

  // refresh token is read from body by backend
  selectCompany: (payload) => http.post("/auth/select-company", payload),

  switchCompany: (payload) => http.post("/auth/switch-company", payload),
};
