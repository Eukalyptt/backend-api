<template>
  <main class="page">
    <h1 class="title">My Wishlist</h1>

    <div v-if="error" class="error">
      {{ error }}
    </div>

    <div v-if="loading" class="loading">Loading…</div>

    <div v-else>
      <p v-if="items.length === 0" class="empty">
        Your wishlist is empty.
      </p>

      <ul v-else class="list">
        <li v-for="it in items" :key="it.ItemID" class="card">
          <div class="card__title">
            {{ it.Name }}
          </div>

          <div class="card__meta">
            <span>{{ it.ItemType }}</span> •
            <span>{{ it.Rarity }}</span> •
            <span>{{ it.ReleaseYear }}</span>
          </div>

          <div class="card__desc">
            {{ it.Description }}
          </div>

          <div class="card__added">
            Added: {{ formatDate(it.addedAt) }}
          </div>

          <button type="button" class="btn" @click="remove(it.ItemID)">
            Remove
          </button>
        </li>
      </ul>

      <button
        v-if="items.length"
        type="button"
        class="btn btn--danger"
        :disabled="deleting"
        @click="deleteAll"
      >
        {{ deleting ? "Deleting..." : "Delete wishlist" }}
      </button>
    </div>
  </main>
</template>

<script>
import { authApi } from "@/api/auth";
import { wishlistApi } from "@/api/wishlist";

export default {
  name: "WishlistView",
  data() {
    return {
      loading: true,
      error: "",
      userID: null,
      items: [],
      deleting: false,
    };
  },
  async created() {
    await this.load();
  },
  methods: {
    formatDate(x) {
      if (!x) return "";
      return new Date(x).toLocaleString();
    },
    async load() {
      this.loading = true;
      this.error = "";
      try {
        const session = await authApi.me();
        if (!session?.ok) {
          this.$router.push("/login");
          return;
        }

        this.userID = session.userID;
        this.items = await wishlistApi.getForUser(this.userID);
      } catch (e) {
        this.error = e?.message || "Failed to load wishlist";
      } finally {
        this.loading = false;
      }
    },
    async remove(itemID) {
      try {
        await wishlistApi.removeItem(this.userID, itemID);
        this.items = this.items.filter((x) => x.ItemID !== itemID);
      } catch (e) {
        this.error = e?.message || "Failed to remove item";
      }
    },
    async deleteAll() {
      const input = window.prompt(
        "This will permanently delete your entire wishlist.\n\nType DELETE to confirm."
      );

      if ((input || "").trim().toUpperCase() !== "DELETE") return;

      this.deleting = true;
      try {
        await wishlistApi.deleteWishlist(this.userID);
        this.items = [];
      } catch (e) {
        this.error = e?.message || "Failed to delete wishlist";
      } finally {
        this.deleting = false;
      }
    },
  },
};
</script>
<style scoped>
.page {
  max-width: 920px;
  margin: 0 auto;
}

.title {
  margin-top: 0;
}

.error {
  color: #ffb3b3;
  margin-bottom: 10px;
}

.loading {
  opacity: 0.8;
}

.empty {
  opacity: 0.85;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
}

.card {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.03);
}

.card__title {
  font-weight: 800;
  margin-bottom: 6px;
}

.card__meta {
  opacity: 0.8;
  margin-bottom: 8px;
}

.card__desc {
  opacity: 0.9;
  margin-bottom: 8px;
}

.card__added {
  opacity: 0.75;
  margin-bottom: 10px;
}

.btn {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.92);
  border-radius: 10px;
  padding: 8px 10px;
  cursor: pointer;
}

.btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn--danger {
  margin-top: 14px;
  border-color: rgba(255, 140, 140, 0.5);
}
</style>
