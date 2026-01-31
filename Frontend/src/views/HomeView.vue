<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="home">
    <h1 class="title">Dashboard</h1>
    <p class="sub">Quick entry points to manage data.</p>

    <div class="grid">
      <RouterLink class="card" to="/item-type">
        <h3>Item Types</h3>
        <p>Manage your type list.</p>
      </RouterLink>

      <RouterLink class="card" to="/item">
        <h3>Items</h3>
        <p>Browse and maintain items.</p>
      </RouterLink>

      <RouterLink class="card" to="/about">
        <h3>About</h3>
        <p>Project info and links.</p>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.title { margin: 0; font-size: 28px; letter-spacing: .2px; text-align: left; }
.sub { margin: 8px 0 18px; color: var(--muted); text-align: left; }

.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 14px;
}

.card {
  grid-column: span 4;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
  transition: transform .12s ease, border-color .12s ease, background .12s ease;
}

.card:hover {
  transform: translateY(-2px);
  border-color: rgba(66,185,131,.35);
  background: rgba(255,255,255,.08);
}

.card h3 { margin: 0 0 6px; font-size: 16px; }
.card p { margin: 0; color: var(--muted); }

@media (max-width: 960px) {
  .card { grid-column: span 12; }
}
</style>
