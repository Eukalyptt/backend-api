<script>
export default {
  name: 'ItemsTable',
  props: {
    items: {
      type: Array,
      default: () => [],
    },
  },
};
</script>

<template>
  <table class="table table-striped">
    <thead>
      <tr>
        <th>ItemID</th>
        <th>Name</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="it in items" :key="it.itemID">
        <td>{{ it.itemID }}</td>
        <td>{{ it.name }}</td>
      </tr>
    </tbody>
  </table>
</template>
