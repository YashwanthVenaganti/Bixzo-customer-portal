import axios from "axios";

export const AUTH_TOKEN_KEY = "bixzo_auth_token";
export const AUTH_USER_KEY = "bixzo_user";
export const AUTH_CHANGE_EVENT = "bixzo_auth_change";
export const GUEST_TOKEN_KEY = "bixzo_guest_cart_token";

function resolveApiBaseUrl() {
  const rawUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
  ).trim();
  const normalized = rawUrl.replace(/\/+$/, "");
  return normalized.endsWith("/api/v1")
    ? normalized
    : `${normalized}/api/v1`;
}

export function getStoredAuthToken() {
  if (typeof window === "undefined") return null;
  return (
    localStorage.getItem(AUTH_TOKEN_KEY) ||
    sessionStorage.getItem(AUTH_TOKEN_KEY)
  );
}

export function setStoredAuthToken(token) {
  if (typeof window === "undefined" || !token) return;
  localStorage.setItem(AUTH_TOKEN_KEY, token);
}

export function getStoredGuestToken() {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem(GUEST_TOKEN_KEY);
  return token && token.trim() ? token.trim() : null;
}

export function setStoredGuestToken(token) {
  if (typeof window === "undefined") return;
  if (typeof token === "string" && token.trim()) {
    localStorage.setItem(GUEST_TOKEN_KEY, token.trim());
  }
}

export function clearGuestToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(GUEST_TOKEN_KEY);
}

export function clearAuthStorage() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_USER_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function extractAccessToken(responseData) {
  if (!responseData || typeof responseData !== "object") return null;
  const payload =
    responseData.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData;

  return (
    payload.accessToken ||
    payload.access_token ||
    payload.token ||
    payload.tokens?.accessToken ||
    payload.tokens?.access_token ||
    responseData.accessToken ||
    responseData.access_token ||
    responseData.token ||
    null
  );
}

const BASE_URL = resolveApiBaseUrl();

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

let refreshPromise = null;

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = apiClient
      .post("/auth/refresh-token", undefined, { _skipAuthRefresh: true })
      .then((res) => {
        const nextToken = extractAccessToken(res.data);
        if (!nextToken) {
          throw new Error("Refresh response did not include an access token.");
        }
        setStoredAuthToken(nextToken);
        return nextToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

function isAuthCredentialEndpoint(url = "") {
  return (
    url.includes("/auth/login") ||
    url.includes("/auth/register") ||
    url.includes("/auth/refresh-token")
  );
}

apiClient.interceptors.request.use(
  (config) => {
    const token = getStoredAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    const guestToken = getStoredGuestToken();
    if (guestToken && !config.headers["x-guest-token"]) {
      config.headers["x-guest-token"] = guestToken;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    const headerGuestToken =
      response?.headers?.["x-guest-token"] ||
      response?.headers?.get?.("x-guest-token");
    const payload =
      response?.data?.data && typeof response.data.data === "object"
        ? response.data.data
        : response?.data;

    if (payload && typeof payload === "object" && payload.is_guest === false) {
      clearGuestToken();
    } else {
      const bodyGuestToken =
        payload?.guest_token ||
        payload?.cart?.guest_token ||
        payload?.custom_box?.guest_token ||
        payload?.customBox?.guest_token ||
        response?.data?.guest_token;
      const resolvedGuestToken =
        (typeof headerGuestToken === "string" && headerGuestToken.trim()) ||
        (typeof bodyGuestToken === "string" && bodyGuestToken.trim()) ||
        "";
      if (resolvedGuestToken && !getStoredAuthToken()) {
        setStoredGuestToken(resolvedGuestToken);
      }
    }

    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response) {
      const { status, data } = error.response;

      if (
        status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        !originalRequest._skipAuthRefresh &&
        !isAuthCredentialEndpoint(originalRequest.url) &&
        getStoredAuthToken()
      ) {
        originalRequest._retry = true;
        try {
          const newToken = await refreshAccessToken();
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          clearAuthStorage();
          return Promise.reject(refreshError);
        }
      }

      switch (status) {
        case 401:
          if (!isAuthCredentialEndpoint(originalRequest?.url) || originalRequest?.url?.includes("/auth/refresh-token")) {
            clearAuthStorage();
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
