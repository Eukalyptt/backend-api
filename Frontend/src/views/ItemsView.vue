<script>
import ItemsTable from "../components/ItemsTable.vue";

export default {
  components: { ItemsTable },
  data() {
    return {
      items: [],
      error: "",
      loading: false,
    };
  },
  async created() {
    this.loading = true;
    this.error = "";

    try {
      const res = await fetch("http://localhost:8080/item");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const raw = await res.json();
      if (!Array.isArray(raw)) throw new Error("API returned non-array payload");

      this.items = raw.map((row) => {
        if (!Array.isArray(row)) {
          throw new Error("API returned unexpected row shape (expected array)");
        }

        return {
          itemID: row[0],
          name: row[1],
          itemType: row[2],
          condition: row[3],
          collection: row[4],
          description: row[5],
          rarity: row[6],
          releaseYear: row[7],
        };
      });

      console.log("items raw:", raw);
      console.log("items normalized:", this.items);
    } catch (e) {
      this.error = e.message || "Failed to load items";
    } finally {
      this.loading = false;
    }
  },
};
</script>

<template>
  <main>
    <div v-if="error" style="color:#ffb3b3; margin-bottom:10px;">
      {{ error }}
    </div>
    <div v-else-if="loading" style="opacity:.8; margin-bottom:10px;">
      Loading…
    </div>

    <ItemsTable :items="items" />
  </main>
</template>
