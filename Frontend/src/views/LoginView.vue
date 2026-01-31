<script setup>
import { computed, ref, onMounted } from "vue";
import { useRouter, RouterLink } from "vue-router";
import { authApi } from "@/api/auth";
import { authUser, authReady, setAuthUser, bootstrapAuth } from "@/auth/state";

const router = useRouter();

const Email = ref("testuser@gmail.com");
const Password = ref("testuser");
const loading = ref(false);
const error = ref("");
const message = ref("");

const isLoggedIn = computed(() => !!authUser.value);

onMounted(async () => {
  if (!authReady.value) await bootstrapAuth();
});

async function onLogin() {
  error.value = "";
  message.value = "";
  loading.value = true;

  try {
    const res = await authApi.login(Email.value, Password.value);
    setAuthUser(res.ok ? res : null);
    await router.push("/");
  } catch (e) {
    if (e?.status === 409) {
      await bootstrapAuth();
      if (authUser.value) return router.push("/");
    }
    error.value = e.message || "Login failed";
  } finally {
    loading.value = false;
  }
}

async function onLogout() {
  error.value = "";
  message.value = "";
  loading.value = true;

  try {
    await authApi.logout();
  } catch {
    // ignore
  } finally {
    setAuthUser(null);
    loading.value = false;
  }
}
</script>

<template>
  <div style="max-width: 420px; text-align: left;">
    <h2 style="margin: 0 0 8px;">Login</h2>

    <div style="display: grid; gap: 10px;">
      <label>
        <div style="opacity:.8; margin-bottom: 6px;">Email</div>
        <input v-model="Email" type="email" style="width: 100%; padding: 10px; border-radius: 10px;" />
      </label>

      <label>
        <div style="opacity:.8; margin-bottom: 6px;">Password</div>
        <input v-model="Password" type="password" style="width: 100%; padding: 10px; border-radius: 10px;" />
      </label>

      <div style="display: flex; gap: 10px;">
        <button
          :disabled="loading"
          @click="onLogin"
          style="flex: 1; padding: 10px; border-radius: 10px;"
        >
          {{ loading ? "Working..." : "Login" }}
        </button>

        <button
          :disabled="loading || !isLoggedIn"
          @click="onLogout"
          style="padding: 10px; border-radius: 10px;"
        >
          Logout
        </button>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 6px;">
        <span style="opacity:.8;">No account?</span>
        <RouterLink
          to="/register"
          style="padding: 8px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.12); color: inherit; text-decoration: none;"
        >
          Register
        </RouterLink>
      </div>

      <div v-if="error" style="color: #ffb3b3;">{{ error }}</div>
      <div v-else-if="message" style="color: #b9f6ca;">{{ message }}</div>

      <pre v-if="authUser" style="white-space: pre-wrap;">{{ authUser }}</pre>
    </div>
  </div>
</template>
