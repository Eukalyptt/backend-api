import { api } from "./http";

function qs(params = {}) {
  const p = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") p.set(k, String(v));
  });
  const s = p.toString();
  return s ? `?${s}` : "";
}

export const commentsApi = {
  listForItem(itemID, { page = 1, pageSize = 20, sort = "newest" } = {}) {
    return api(`/item/${encodeURIComponent(itemID)}/comments${qs({ page, pageSize, sort })}`);
  },

  createForItem(itemID, content) {
    return api(`/item/${encodeURIComponent(itemID)}/comments`, {
      method: "POST",
      body: JSON.stringify({ content }),
    });
  },
};
