<script setup>
defineProps({
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" }
});
</script>

<template>
  <div class="ph">
    <h1 class="ph__title">{{ title }}</h1>
    <p v-if="subtitle" class="ph__sub">{{ subtitle }}</p>
  </div>
</template>

<style scoped>
.ph { text-align: left; margin-bottom: 18px; }
.ph__title { margin: 0; font-size: 24px; }
.ph__sub { margin: 6px 0 0; color: rgba(0,0,0,.6); }
</style>
