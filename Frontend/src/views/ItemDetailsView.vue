<script>
import { itemsApi } from "@/api/items";
import CommentsSection from "@/components/comments/CommentsSection.vue";

function normalizeItem(data, fallbackItemID) {
  if (!data || Array.isArray(data) || typeof data !== "object") return null;

  return {
    Name: data.Name ?? data.name ?? "",
    Description: data.Description ?? data.description ?? "",
    Condition: data.Condition ?? data.condition ?? "",
    Collection: data.Collection ?? data.collection ?? "",
    Rarity: data.Rarity ?? data.rarity ?? "",
    ReleaseYear: data.ReleaseYear ?? data.releaseYear ?? null,
    ItemType: data.ItemType ?? data.itemType ?? "",
    CreatedAt: data.CreatedAt ?? data.createdAt ?? null,
    UpdatedAt: data.UpdatedAt ?? data.updatedAt ?? null,
  };
}

export default {
  name: "ItemDetailsView",
  components: { CommentsSection },
  props: {
    itemID: { type: String, required: true },
  },
  data() {
    return {
      item: null,
      loading: false,
      error: "",
    };
  },
  async created() {
    await this.load();
  },
  watch: {
    itemID() {
      this.load();
    },
  },
  methods: {
    async load() {
      this.loading = true;
      this.error = "";
      this.item = null;

      try {
        const data = await itemsApi.get(this.itemID);
        const normalized = normalizeItem(data, this.itemID);
        if (!normalized) throw new Error("Unexpected item payload from API");
        this.item = normalized;
      } catch (e) {
        this.error = e.message || "Failed to load item";
      } finally {
        this.loading = false;
      }
    },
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

    <section v-if="item" class="card">
      <div class="card__header">
        <div>
          <h1 class="title">{{ item.Name }}</h1>
          <div class="meta">
            {{ item.Collection }} · {{ item.Rarity }} · {{ item.Condition }} · {{ item.ReleaseYear }}
          </div>
        </div>

        <RouterLink class="back" to="/item">← Back</RouterLink>
      </div>

      <div class="body">
        <div class="grid">
          <div><span class="k">Item Type:</span> <span class="v">{{ item.ItemType }}</span></div>
        </div>

        <h3 class="h">Description</h3>
        <p class="descfull">{{ item.Description }}</p>
      </div>
    </section>

    <CommentsSection :item-id="itemID" />
  </main>
</template>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(0,0,0,.28);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  overflow: hidden;
  margin-bottom: 16px;
}

.card__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.title { margin: 0; font-size: 22px; letter-spacing: .2px; }
.meta { opacity: .75; font-size: 13px; margin-top: 4px; }
.body { padding: 14px 16px; }

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
  margin-bottom: 12px;
}
.k { opacity: .7; margin-right: 6px; }
.v { opacity: .95; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }

.h { margin: 14px 0 6px; }
.descfull { margin: 0; opacity: .92; white-space: pre-wrap; }

.back {
  color: rgba(255,255,255,.9);
  text-decoration: none;
  opacity: .85;
}
.back:hover { opacity: 1; }
</style>
