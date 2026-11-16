import axios from "axios";

// Base API URL: Defaults to FakeStoreAPI (for live mock eCommerce products) or your custom backend URL
const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://fakestoreapi.com";

// Create custom Axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request Interceptor: Attach Auth Token if available
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token =
        localStorage.getItem("bixzo_auth_token") ||
        sessionStorage.getItem("bixzo_auth_token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Global Error Handling & Normalized Responses
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Unauthorized - Session expired or invalid token
          if (typeof window !== "undefined") {
            localStorage.removeItem("bixzo_auth_token");
            localStorage.removeItem("bixzo_user");
          }
          console.warn("[API 401]: Session expired or unauthorized.");
          break;

        case 403:
          console.error("[API 403]: Access forbidden.", data?.message);
          break;

        case 404:
          console.error("[API 404]: Resource not found.", error.config?.url);
          break;

        case 500:
          console.error("[API 500]: Internal server error.", data?.message);
          break;

        default:
          console.error(`[API Error ${status}]:`, data?.message || error.message);
      }
    } else if (error.request) {
      console.error("[API Network Error]: No response received from server.");
    } else {
      console.error("[API Config Error]:", error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
