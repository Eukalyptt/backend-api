<script>
import ItemsTable from '../components/ItemsTable.vue';

export default {
  components: { ItemsTable },
  data() {
    return { items: [] };
  },
  async created() {
    const res = await fetch('http://localhost:8080/item');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const raw = await res.json();

    this.items = raw.map((row) => ({
      itemID: row[0],
      name: row[1],
    }));

    console.log('items:', this.items);
  },
};
</script>

<template>
  <main>
    <ItemsTable :items="items" />
  </main>
</template>
