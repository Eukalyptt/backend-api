<script setup>
import { ref } from "vue";
import { authApi } from "@/api/auth";

const Email = ref("testuser@gmail.com");
const Password = ref("testuser");
const loading = ref(false);
const error = ref("");
const message = ref("");
const user = ref(null);

async function onLogin() {
  error.value = "";
  message.value = "";
  loading.value = true;

  try {
    user.value = await authApi.login(Email.value, Password.value);
    message.value = "Logged in successfully.";
  } catch (e) {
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
    user.value = null;
    message.value = "Logged out.";
  } catch (e) {
    error.value = e.message || "Logout failed";
  } finally {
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
        <input
          v-model="Email"
          type="email"
          style="width: 100%; padding: 10px; border-radius: 10px;"
        />
      </label>

      <label>
        <div style="opacity:.8; margin-bottom: 6px;">Password</div>
        <input
          v-model="Password"
          type="password"
          style="width: 100%; padding: 10px; border-radius: 10px;"
        />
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
          :disabled="loading || !user"
          @click="onLogout"
          style="padding: 10px; border-radius: 10px;"
        >
          Logout
        </button>
      </div>

      <div v-if="error" style="color: #ffb3b3;">{{ error }}</div>
      <div v-else-if="message" style="color: #b9f6ca;">{{ message }}</div>

      <pre v-if="user" style="white-space: pre-wrap;">{{ user }}</pre>
    </div>
  </div>
</template>
