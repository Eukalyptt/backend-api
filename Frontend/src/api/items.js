import { api } from "./http";

export const itemsApi = {
  list() {
    return api("/item");
  },
};
