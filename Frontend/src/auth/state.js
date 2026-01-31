import { ref } from "vue";
import { authApi } from "@/api/auth";

export const authUser = ref(null);
export const authReady = ref(false);

export function setAuthUser(u) {
  authUser.value = u;
  localStorage.setItem("authUser", JSON.stringify(u || null));
}

export function loadAuthUser() {
  try {
    authUser.value = JSON.parse(localStorage.getItem("authUser"));
  } catch {
    authUser.value = null;
  }
}


export async function bootstrapAuth() {
  authReady.value = false;
  try {
    const res = await authApi.me();
    authUser.value = res && res.ok ? res : null;
    localStorage.setItem("authUser", JSON.stringify(authUser.value || null));
  } catch {
    authUser.value = null;
    localStorage.setItem("authUser", "null");
  } finally {
    authReady.value = true;
  }
}