<template>
  <div class="register">
    <h2 class="register__title">Register</h2>

    <div class="form">
      <label class="field">
        <div class="field__label">Username</div>
        <input v-model="Username" type="text" class="input" />
      </label>

      <label class="field">
        <div class="field__label">Email</div>
        <input v-model="Email" type="email" class="input" />
      </label>

      <label class="field">
        <div class="field__label">Password</div>
        <input v-model="Password" type="password" class="input" />
      </label>

      <button
        class="btn btn--primary"
        :disabled="loading"
        @click="onRegister"
      >
        {{ loading ? "Working..." : "Create account" }}
      </button>

      <div v-if="error" class="status status--error">{{ error }}</div>
    </div>
  </div>
</template>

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
    error.value = e?.message || "Register failed";
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.register {
  max-width: 420px;
  text-align: left;
}

.register__title {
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

.btn {
  padding: 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.92);
  cursor: pointer;
}

.btn--primary {
  width: 100%;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}

.status {
  margin-top: 2px;
}

.status--error {
  color: #ffb3b3;
}
</style>
