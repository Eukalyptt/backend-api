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

<template>
  <main>
    <h1 style="margin-top:0;">My Wishlist</h1>

    <div v-if="error" style="color:#ffb3b3; margin-bottom:10px;">
      {{ error }}
    </div>

    <div v-if="loading" style="opacity:.8;">Loading…</div>

    <div v-else>
      <p v-if="items.length === 0" style="opacity:.85;">
        Your wishlist is empty.
      </p>

      <ul v-else style="list-style:none; padding:0; display:grid; gap:12px;">
        <li
          v-for="it in items"
          :key="it.ItemID"
          style="border:1px solid rgba(255,255,255,.10); border-radius:14px; padding:12px;"
        >
          <div style="font-weight:800; margin-bottom:6px;">
            {{ it.Name }}
          </div>

          <div style="opacity:.8; margin-bottom:8px;">
            <span>{{ it.ItemType }}</span> •
            <span>{{ it.Rarity }}</span> •
            <span>{{ it.ReleaseYear }}</span>
          </div>

          <div style="opacity:.9; margin-bottom:8px;">
            {{ it.Description }}
          </div>

          <div style="opacity:.75; margin-bottom:10px;">
            Added: {{ formatDate(it.addedAt) }}
          </div>

          <button type="button" @click="remove(it.ItemID)">
            Remove
          </button>
        </li>
      </ul>

      <button
        v-if="items.length"
        type="button"
        :disabled="deleting"
        style="margin-top:14px; border:1px solid rgba(255,140,140,.5);"
        @click="deleteAll">
        {{ deleting ? "Deleting..." : "Delete wishlist" }}
    </button>

    </div>
  </main>
</template>
