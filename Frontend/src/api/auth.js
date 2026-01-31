import { api } from "./http";

export const authApi = {
  register(Username, Email, Password) {
    return api("/users", {
      method: "POST",
      body: JSON.stringify({ Username, Email, Password }),
    });
  },
  login(Email, Password) {
    return api("/sessions", {
      method: "POST",
      body: JSON.stringify({ Email, Password }),
    });
  },
  me() {
    return api("/sessions/me");
  },
  logout() {
    return api("/sessions/logout", { method: "POST" });
  },
};