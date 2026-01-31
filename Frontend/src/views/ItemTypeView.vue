<script>
import ItemTypeTable from "../components/ItemTypeTable.vue";
import { itemTypesApi } from "@/api/itemTypes";

export default {
  components: { ItemTypeTable },
  data() {
    return {
      allItemTypes: [],
      loading: false,
      error: "",
    };
  },
  async created() {
    await this.load();
  },
  methods: {
    async load() {
      this.loading = true;
      this.error = "";
      try {
        const raw = await itemTypesApi.list();
        this.allItemTypes = raw.map((t) => ({
          typeID: t.typeID,
          ItemTypeName: t.ItemTypeName,
        }));
      } catch (e) {
        this.error = e.message || "Failed to load item types";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<template>
  <main>
    <div v-if="error" style="color:#ffb3b3; margin-bottom:10px;">{{ error }}</div>
    <div v-if="loading" style="opacity:.8; margin-bottom:10px;">Loading…</div>

    <ItemTypeTable :items="allItemTypes" @deleted="load" />
  </main>
</template>
