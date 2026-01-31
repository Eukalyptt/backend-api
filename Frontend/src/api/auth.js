import { api } from "./http";

export const authApi = {
  login(Email, Password) {
    return api("/sessions", {
      method: "POST",
      body: JSON.stringify({ Email, Password }),
    });
  },
  logout() {
    return api("/sessions/logout", { method: "POST" });
  },
};
