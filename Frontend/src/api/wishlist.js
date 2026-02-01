import { api } from "./http";

export const wishlistApi = {
  getForUser(userID) {
    return api(`/users/${userID}/wishlist`);
  },
  addItem(userID, itemID) {
    return api(`/users/${userID}/wishlist/items`, {
      method: "POST",
      body: JSON.stringify({ itemID }),
    });
  },
  removeItem(userID, itemID) {
    return api(`/users/${userID}/wishlist/items/${itemID}`, {
      method: "DELETE",
    });
  },
  deleteWishlist(userID) {
    return api(`/users/${userID}/wishlist`, { method: "DELETE" });
  },
};
