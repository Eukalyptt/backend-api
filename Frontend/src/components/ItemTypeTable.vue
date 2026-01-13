<script>
export default {
  name: 'ItemTypeTable',
  props: {
    items: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['deleted'],
  methods: {
    async deltest(typeID) {
      await fetch(`http://localhost:8080/item-type/${typeID}`, { method: 'DELETE' });
      this.$emit('deleted');
    },
  },
};
</script>

<template>
  <table class="table table-striped">
    <thead>
      <tr>
        <th>Itemi type ID</th>
        <th>Itemi type nimi</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in items" :key="item.typeID">
        <td>{{ item.typeID }}</td>
        <td>{{ item.ItemTypeName }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
</style>
