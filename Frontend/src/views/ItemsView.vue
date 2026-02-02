<template>
  <main>
    <div v-if="error" class="error">
      {{ error }}
    </div>

    <div 
      v-else-if="loading" 
      class="loading"
    >
      Loading…
    </div>

    <ItemsTable :items="items" />
  </main>
</template>

<script>
import ItemsTable from "../components/ItemsTable.vue";
import { itemsApi } from "@/api/items";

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
      const raw = await itemsApi.list();
      if (!Array.isArray(raw)) throw new Error("API returned non-array payload");

      this.items = raw.map((row) => {
        if (!Array.isArray(row)) {
          throw new Error("API returned unexpected row shape (expected array)");
        }

        return {
          itemID: String(row[0]),
          name: String(row[1]),
          itemType: row[2] != null ? String(row[2]) : "",
          condition: row[3] != null ? String(row[3]) : "",
          collection: row[4] != null ? String(row[4]) : "",
          description: row[5] != null ? String(row[5]) : "",
          rarity: row[6] != null ? String(row[6]) : "",
          releaseYear: row[7] != null ? Number(row[7]) : null,
        };
      });
    } catch (e) {
      this.error = e?.message || "Failed to load items";
    } finally {
      this.loading = false;
    }
  },
};
</script>

<style scoped>
.error {
  color: #ffb3b3;
  margin-bottom: 10px;
}

.loading {
  opacity: 0.8;
  margin-bottom: 10px;
}
</style>