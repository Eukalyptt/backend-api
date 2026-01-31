import { api } from "./http";

export const itemTypesApi = {
  list() {
    return api("/item-type");
  },
};
