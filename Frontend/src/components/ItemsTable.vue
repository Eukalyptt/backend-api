<template>
  <section class="card">
    <div class="card__header">
      <h2 class="title">Items</h2>
      <div class="meta">{{ items.length }} total</div>
    </div>

    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th class="col-name">Name</th>
            <th>Item Type</th>
            <th>Condition</th>
            <th>Collection</th>
            <th>Rarity</th>
            <th class="col-year">Release Year</th>
            <th class="col-desc">Description</th>
            <th class="col-actions">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="!items.length">
            <td colspan="8" class="empty">No items found.</td>
          </tr>

          <tr v-for="it in items" :key="it.itemID">
            <td class="strong">
              <RouterLink
                class="name-link"
                :to="{ name: 'item-details', params: { itemID: it.itemID } }"
                :title="it.name"
              >
                {{ it.name }}
              </RouterLink>
            </td>

            <td><span class="pill">{{ it.itemType }}</span></td>
            <td>{{ it.condition }}</td>
            <td>{{ it.collection }}</td>
            <td>{{ it.rarity }}</td>
            <td class="year">{{ it.releaseYear }}</td>

            <td class="desc" :title="it.description">
              {{ it.description }}
            </td>

            <td class="col-actions">
              <button
                type="button"
                class="btn"
                :disabled="!isLoggedIn || busyId === it.itemID"
                @click="addToWishlist(it.itemID)"
              >
                {{ busyId === it.itemID ? "Adding..." : "Add" }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="error" class="error">
      {{ error }}
    </div>
  </section>
</template>

<script>
import { authUser } from "@/auth/state";
import { wishlistApi } from "@/api/wishlist";

export default {
  name: "ItemsTable",
  props: {
    items: { type: Array, default: () => [] },
  },
  data() {
    return {
      busyId: null,
      error: "",
    };
  },
  computed: {
    isLoggedIn() {
      return !!authUser.value?.ok;
    },
  },
  methods: {
    async addToWishlist(itemID) {
      this.error = "";

      if (!authUser.value?.ok) {
        this.$router.push("/login");
        return;
      }

      if (this.busyId === itemID) return;

      this.busyId = itemID;
      try {
        await wishlistApi.addItem(authUser.value.userID, itemID);
      } catch (e) {
        this.error = e?.message || "Failed to add item to wishlist";
      } finally {
        this.busyId = null;
      }
    },
  },
};
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  overflow: hidden;
}

.card__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.title {
  margin: 0;
  font-size: 18px;
  letter-spacing: 0.2px;
}

.meta {
  opacity: 0.75;
  font-size: 13px;
}

.table-wrap {
  overflow: auto;
}

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  min-width: 980px;
}

thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  text-align: left;
  font-weight: 750;
  font-size: 13px;
  letter-spacing: 0.2px;
  color: rgba(255, 255, 255, 0.92);
  background: rgba(10, 14, 26, 0.72);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 12px 12px;
  white-space: nowrap;
}

tbody td {
  padding: 12px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.9);
  vertical-align: top;
}

tbody tr:hover td {
  background: rgba(255, 255, 255, 0.03);
}

.strong {
  font-weight: 750;
}

.pill {
  display: inline-block;
  padding: 6px 10px;
  border-radius: 999px;
  font-weight: 650;
  font-size: 12px;
  border: 1px solid rgba(66, 185, 131, 0.28);
  background: rgba(66, 185, 131, 0.12);
}

.year {
  white-space: nowrap;
}

.desc {
  max-width: 340px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 0.92;
}

.empty {
  padding: 18px 12px;
  opacity: 0.75;
}

.col-name {
  min-width: 160px;
}
.col-year {
  min-width: 110px;
}
.col-desc {
  min-width: 280px;
}
.col-actions {
  min-width: 120px;
}

.name-link {
  color: rgba(255, 255, 255, 0.95);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.18);
}
.name-link:hover {
  border-bottom-color: rgba(66, 185, 131, 0.55);
}

.btn {
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.92);
  cursor: pointer;
}

.btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  padding: 10px 16px;
  color: #ffb3b3;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
</style>
