<template>
  <div class="login">
    <h2 class="login__title">Login</h2>

    <div class="form">
      <label class="field">
        <div class="field__label">Email</div>
        <input v-model="Email" type="email" class="input" />
      </label>

      <label class="field">
        <div class="field__label">Password</div>
        <input v-model="Password" type="password" class="input" />
      </label>

      <div class="actions">
        <button
          class="btn btn--primary"
          :disabled="loading"
          @click="onLogin"
        >
          {{ loading ? "Working..." : "Login" }}
        </button>

        <button
          class="btn"
          :disabled="loading || !isLoggedIn"
          @click="onLogout"
        >
          Logout
        </button>
      </div>

      <div class="registerRow">
        <span class="muted">No account?</span>
        <RouterLink to="/register" class="pillLink">
          Register
        </RouterLink>
      </div>

      <div v-if="error" class="status status--error">{{ error }}</div>
      <div v-else-if="message" class="status status--ok">{{ message }}</div>

      <pre v-if="authUser" class="debug">{{ authUser }}</pre>
    </div>
  </div>
</template>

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
    error.value = e?.message || "Login failed";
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

<style scoped>
.login {
  max-width: 420px;
  text-align: left;
}

.login__title {
  margin: 0 0 8px;
}

.form {
  display: grid;
  gap: 10px;
}

.field__label {
  opacity: 0.8;
  margin-bottom: 6px;
}

.input {
  width: 100%;
  padding: 10px;
  border-radius: 10px;

  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.92);
  outline: none;
}

.input:focus {
  border-color: rgba(66, 185, 131, 0.45);
  box-shadow: 0 0 0 4px rgba(66, 185, 131, 0.12);
}

.actions {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.92);
  cursor: pointer;
}

.btn--primary {
  flex: 1;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}

.registerRow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 6px;
}

.muted {
  opacity: 0.8;
}

.pillLink {
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: inherit;
  text-decoration: none;
}

.pillLink:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.18);
}

.status {
  margin-top: 2px;
}

.status--error {
  color: #ffb3b3;
}

.status--ok {
  color: #b9f6ca;
}

.debug {
  white-space: pre-wrap;
  margin: 0;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(0, 0, 0, 0.25);
}
</style>
