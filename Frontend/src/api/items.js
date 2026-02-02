import { api } from "./http";

export const itemsApi = {
  list() {
    return api("/item");
  },

  async get(itemID) {
    return api(`/item/${encodeURIComponent(itemID)}`);
  },
};