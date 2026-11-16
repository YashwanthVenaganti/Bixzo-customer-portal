import apiClient from "./axios";

export const cartService = {
  // Get cart for user
  async getUserCart(userId = 1) {
    try {
      const response = await apiClient.get(`/carts/user/${userId}`);
      return response.data;
    } catch (error) {
      console.warn("Could not fetch remote cart, using client state", error?.message);
      return [];
    }
  },

  // Add item to remote cart
  async addToRemoteCart(userId = 1, products = []) {
    return apiClient.post("/carts", {
      userId,
      date: new Date().toISOString(),
      products,
    });
  },

  // Update remote cart
  async updateRemoteCart(cartId, products) {
    return apiClient.put(`/carts/${cartId}`, { products });
  },

  // Delete remote cart
  async deleteRemoteCart(cartId) {
    return apiClient.delete(`/carts/${cartId}`);
  },
};

export default cartService;
