<template>
  <section class="card">
    <div class="card__header">
      <h2 class="title">Comments</h2>

      <label class="sort">
        Sort:
        <select v-model="sort" :disabled="loading">
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </label>
    </div>

    <div class="body">
      <div v-if="error" class="err">{{ error }}</div>
      <div v-else-if="loading && comments.length === 0" class="muted">Loading…</div>

      <div v-if="!loading && comments.length === 0" class="muted">
        No comments yet.
      </div>

      <ul v-if="comments.length" class="list">
        <li v-for="c in comments" :key="c.commentID" class="row">
          <div class="meta">
            <span class="user">{{ displayName(c) }}</span>
            <span v-if="c.createdAt" class="date"> · {{ formatDate(c.createdAt) }}</span>
          </div>
          <div class="content">{{ c.content }}</div>
        </li>
      </ul>

      <div class="pager">
        <button class="btn" :disabled="loading || !hasPrev" @click="prevPage">Previous</button>
        <div class="pageinfo">
          Page <span class="mono">{{ page }}</span>
        </div>
        <button class="btn" :disabled="loading || !hasNext" @click="nextPage">Next</button>
      </div>

      <hr class="sep" />

      <div v-if="isLoggedIn" class="form">
        <textarea
          v-model="newContent"
          class="ta"
          rows="3"
          placeholder="Write a comment…"
          :disabled="posting"
        />
        <button class="btn primary" :disabled="posting || !newContent.trim()" @click="submit">
          {{ posting ? "Posting…" : "Post comment" }}
        </button>
      </div>

      <div v-else class="muted">
        You must be logged in to comment.
        <button class="btn btn-inline" @click="$router.push('/login')">Login</button>
      </div>
    </div>
  </section>
</template>

<script>
import { commentsApi } from "@/api/comments";
import { authApi } from "@/api/auth";

export default {
  name: "CommentsSection",
  props: {
    itemId: { type: String, required: true },
  },
  data() {
    return {
      me: null,

      comments: [],
      loading: false,
      posting: false,
      error: "",

      sort: "newest",
      page: 1,
      pageSize: 4,
      hasNext: false,
      hasPrev: false,

      newContent: "",

      _reqId: 0,
    };
  },
  computed: {
    isLoggedIn() {
      return !!this.me?.ok;
    },
  },
  async created() {
    await this.loadMe();
    await this.loadPage(1);
  },
  watch: {
    itemId() {
      this.page = 1;
      this.comments = [];
      this.hasNext = false;
      this.hasPrev = false;

      this.loadPage(1);
    },
    sort() {
      this.page = 1;
      this.comments = [];
      this.hasNext = false;
      this.hasPrev = false;

      this.loadPage(1);
    },
  },
  methods: {
    async loadMe() {
      try {
        this.me = await authApi.me();
      } catch {
        this.me = { ok: false };
      }
    },

    async loadPage(page) {
      const reqId = ++this._reqId;

      this.loading = true;
      this.error = "";

      try {
        const safePage = Math.max(Number(page) || 1, 1);

        const batch = await commentsApi.listForItem(this.itemId, {
          page: safePage,
          pageSize: this.pageSize + 1,
          sort: this.sort,
        });

        if (reqId !== this._reqId) return;

        const arr = Array.isArray(batch) ? batch : [];
        this.hasNext = arr.length > this.pageSize;
        this.hasPrev = safePage > 1;

        this.comments = arr.slice(0, this.pageSize);
        this.page = safePage;
      } catch (e) {
        if (reqId !== this._reqId) return;
        this.error = e?.message || "Failed to load comments";
      } finally {
        if (reqId === this._reqId) this.loading = false;
      }
    },

    async nextPage() {
      if (this.loading || !this.hasNext) return;
      await this.loadPage(this.page + 1);
    },

    async prevPage() {
      if (this.loading || !this.hasPrev) return;
      await this.loadPage(this.page - 1);
    },

    async submit() {
      const content = this.newContent.trim();
      if (!content) return;

      this.posting = true;
      this.error = "";

      try {
        await commentsApi.createForItem(this.itemId, content);
        this.newContent = "";

        if (this.sort === "newest") {
          await this.loadPage(1);
        } else {
          await this.loadPage(this.page);
        }
      } catch (e) {
        if (e?.status === 401) {
          this.$router.push("/login");
          return;
        }
        this.error = e?.message || "Failed to post comment";
      } finally {
        this.posting = false;
      }
    },

    displayName(c) {
      if (c?.username) return c.username;
      if (c?.Username) return c.Username;

      const u = c?.User || c?.user || c?.users;
      if (u?.Username) return u.Username;

      return c?.userID || "Unknown";
    },

    formatDate(iso) {
      if (!iso) return "";
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return String(iso);

      const pad = (n) => String(n).padStart(2, "0");
      return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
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

.sort select {
  margin-left: 8px;
}

.body {
  padding: 14px 16px;
}

.err {
  color: #ffb3b3;
  margin-bottom: 10px;
}

.muted {
  opacity: 0.75;
}

.list {
  list-style: none;
  padding: 0;
  margin: 12px 0;
  display: grid;
  gap: 10px;
}

.row {
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  background: rgba(10, 14, 26, 0.35);
}

.meta {
  opacity: 0.85;
  font-size: 12px;
  margin-bottom: 6px;
}

.user {
  font-weight: 650;
}

.date {
  opacity: 0.75;
}

.content {
  white-space: pre-wrap;
  opacity: 0.95;
}

.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
}

.pageinfo {
  opacity: 0.8;
  font-size: 13px;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

.sep {
  margin: 14px 0;
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.form {
  display: grid;
  gap: 10px;
}

.ta {
  width: 100%;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(10, 14, 26, 0.35);
  color: rgba(255, 255, 255, 0.92);
  outline: none;
}

.ta:disabled {
  opacity: 0.7;
}

/* Buttons */
.btn {
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: transparent;
  color: rgba(255, 255, 255, 0.92);
  cursor: pointer;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn.primary {
  border-color: rgba(66, 185, 131, 0.28);
  background: rgba(66, 185, 131, 0.12);
}

.btn-inline {
  margin-left: 10px;
}
</style>
