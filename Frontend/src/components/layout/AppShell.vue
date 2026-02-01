<script setup>
import { onMounted, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import AppFooter from "@/components/layout/AppFooter.vue";
import { authApi } from "@/api/auth";
import { authUser, authReady, loadAuthUser, setAuthUser, bootstrapAuth } from "@/auth/state";

const router = useRouter();
const busy = ref(false);

onMounted(async () => {
  loadAuthUser();
  await bootstrapAuth();
});

async function doLogout() {
  busy.value = true;
  try {
    await authApi.logout();
  } catch {
    // ignore
  } finally {
    setAuthUser(null);
    busy.value = false;
    await router.push("/login");
  }
}
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <div class="container">
        <div class="topbar__inner">
          <RouterLink class="brand" to="/">CS2 Pood</RouterLink>

          <nav class="nav">
            <RouterLink class="nav__link" to="/">Home</RouterLink>
            <RouterLink class="nav__link" to="/about">About</RouterLink>
            <RouterLink class="nav__link" to="/item-type">Item Types</RouterLink>
            <RouterLink class="nav__link" to="/item">Items</RouterLink>
            <RouterLink class="nav__link" to="/wishlist">Wishlist</RouterLink>
            <RouterLink
              v-if="authReady && !authUser"
              class="nav__link nav__link--cta"
              to="/login"
            >
              Login
            </RouterLink>

            <button
              v-else-if="authReady && authUser"
              class="nav__link nav__link--cta"
              type="button"
              :disabled="busy"
              @click="doLogout"
            >
              Logout
            </button>
          </nav>
        </div>
      </div>
    </header>

    <main class="main">
      <div class="container">
        <slot />
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: transparent;
}

.topbar::before{
  content:"";
  position:absolute;
  inset:0;
  background:
    radial-gradient(800px 260px at 30% 0%, rgba(66,185,131,.20), transparent 60%),
    linear-gradient(180deg, rgba(7,10,20,.85), rgba(7,10,20,.10));
  pointer-events:none;
}

.topbar__inner{
  position: relative;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  background: var(--chrome);
  backdrop-filter: blur(var(--chromeBlur));
  -webkit-backdrop-filter: blur(var(--chromeBlur));

  border-radius: var(--radius);
  border: 1px solid var(--chromeBorder);
  overflow: hidden;

  box-shadow: var(--shadow);
  padding: 0 14px;
}

.brand {
  font-weight: 800;
  letter-spacing: 0.2px;
  color: var(--text);
  opacity: 0.95;
}

.nav {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
}

.nav__link {
  padding: 8px 10px;
  border-radius: 999px;
  color: var(--muted);
  font-weight: 650;
  line-height: 1;
  border: 1px solid transparent;
}

.nav__link:hover {
  color: var(--text);
  background: rgba(255,255,255,.06);
  border-color: rgba(255,255,255,.08);
}

.nav__link.router-link-exact-active {
  color: var(--text);
  background: rgba(66,185,131,.14);
  border-color: rgba(66,185,131,.28);
}

/* ✅ väike “CTA” styling loginile */
.nav__link--cta {
  color: var(--text);
  background: rgba(255,255,255,.06);
  border-color: rgba(255,255,255,.10);
}

.main {
  flex: 1;
  padding: 26px 0;
}
</style>
