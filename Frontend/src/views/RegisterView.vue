<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { authApi } from "@/api/auth";
import { setAuthUser } from "@/auth/state";

const router = useRouter();

const Username = ref("");
const Email = ref("");
const Password = ref("");
const loading = ref(false);
const error = ref("");

async function onRegister() {
  error.value = "";
  loading.value = true;

  try {
    await authApi.register(Username.value, Email.value, Password.value);

    const session = await authApi.login(Email.value, Password.value);

    setAuthUser(session.ok ? session : null);

    await router.push("/");
  } catch (e) {
    error.value = e.message || "Register failed";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div style="max-width: 420px; text-align: left;">
    <h2 style="margin: 0 0 8px;">Register</h2>

    <div style="display: grid; gap: 10px;">
      <label>
        <div style="opacity:.8; margin-bottom: 6px;">Username</div>
        <input v-model="Username" type="text" style="width: 100%; padding: 10px; border-radius: 10px;" />
      </label>

      <label>
        <div style="opacity:.8; margin-bottom: 6px;">Email</div>
        <input v-model="Email" type="email" style="width: 100%; padding: 10px; border-radius: 10px;" />
      </label>

      <label>
        <div style="opacity:.8; margin-bottom: 6px;">Password</div>
        <input v-model="Password" type="password" style="width: 100%; padding: 10px; border-radius: 10px;" />
      </label>

      <button :disabled="loading" @click="onRegister" style="padding: 10px; border-radius: 10px;">
        {{ loading ? "Working..." : "Create account" }}
      </button>

      <div v-if="error" style="color: #ffb3b3;">{{ error }}</div>
    </div>
  </div>
</template>
