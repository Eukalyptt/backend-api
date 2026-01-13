<script>
import ItemTypeTable from '../components/ItemTypeTable.vue';

export default {
  components: { ItemTypeTable },
  data() {
    return { allItemTypes: [] };
  },
  async created() {
    await this.load();
  },
  methods: {
    async load() {
      const res = await fetch('http://localhost:8080/item-type');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.allItemTypes = await res.json();
      console.log('item-types:', this.allItemTypes);
    },
  },
};
</script>

<template>
  <main>
    <ItemTypeTable :items="allItemTypes" @deleted="load" />
  </main>
</template>
