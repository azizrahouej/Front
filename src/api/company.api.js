import { http } from "./http";

export const companyApi = {
  // refreshToken must be inside body
  createCompany: (payload) => http.post("/companies", payload),
  // (إذا خليتها GET في backend ما تنجمش تبعث body، لذلك نخليها backend POST كما قلتلك)
  listMyCompanies: (payload) => http.post("/companies/my", payload),
};
