import apiClient from "./axios";

export const authService = {
  // Login
  async login(username, password) {
    const response = await apiClient.post("/auth/login", {
      username,
      password,
    });
    if (response.data?.token && typeof window !== "undefined") {
      localStorage.setItem("bixzo_auth_token", response.data.token);
      localStorage.setItem(
        "bixzo_user",
        JSON.stringify({ username, token: response.data.token })
      );
    }
    return response.data;
  },

  // Logout
  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("bixzo_auth_token");
      localStorage.removeItem("bixzo_user");
    }
  },

  // Check if user is logged in
  getCurrentUser() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bixzo_user");
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  },
};

export default authService;
