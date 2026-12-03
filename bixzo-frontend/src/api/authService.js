import apiClient, {
  AUTH_CHANGE_EVENT,
  AUTH_USER_KEY,
  clearAuthStorage,
  clearGuestToken,
  extractAccessToken,
  getStoredAuthToken,
  getStoredGuestToken,
  setStoredAuthToken,
} from "./axios";

const ALLOWED_DEVICE_TYPES = new Set(["DESKTOP", "MOBILE", "TABLET", "OTHER"]);

function detectDeviceType(override) {
  if (override && ALLOWED_DEVICE_TYPES.has(override)) {
    return override;
  }
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "OTHER";
  }
  const ua = navigator.userAgent || "";
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) {
    return "TABLET";
  }
  if (/mobi|iphone|ipod|android/i.test(ua)) {
    return "MOBILE";
  }
  return "DESKTOP";
}

function extractUserPayload(responseData) {
  if (!responseData || typeof responseData !== "object") return null;
  const payload =
    responseData.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData;

  if (payload.user && typeof payload.user === "object") {
    return payload.user;
  }
  if (responseData.user && typeof responseData.user === "object") {
    return responseData.user;
  }
  if (payload.id || payload.email || payload.phone) {
    return payload;
  }
  return null;
}

function setStoredUser(user) {
  if (typeof window === "undefined" || !user) return;
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function getApiErrorMessage(
  error,
  fallback = "Something went wrong. Please try again."
) {
  const data = error?.response?.data;

  if (typeof data?.message === "string" && data.message.trim()) {
    return data.message;
  }

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    const first = data.errors[0];
    if (typeof first === "string" && first.trim()) return first;
    if (typeof first?.message === "string" && first.message.trim()) {
      return first.message;
    }
    if (typeof first?.msg === "string" && first.msg.trim()) {
      return first.msg;
    }
  }

  if (typeof data?.error === "string" && data.error.trim()) {
    return data.error;
  }
  if (typeof data?.error?.message === "string" && data.error.message.trim()) {
    return data.error.message;
  }

  if (error?.request && !error?.response) {
    return "Unable to reach the server. Please check your connection and try again.";
  }

  if (typeof error?.message === "string" && error.message.trim()) {
    return error.message;
  }

  return fallback;
}

async function persistAuthSession(responseData, fetchMe) {
  const token = extractAccessToken(responseData);
  const user = extractUserPayload(responseData);

  if (token) {
    setStoredAuthToken(token);
    if (user) {
      setStoredUser(user);
    } else if (fetchMe) {
      try {
        await fetchMe();
      } catch {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
        }
      }
    }
  } else if (user) {
    setStoredUser(user);
  }

  return Boolean(token);
}

function splitFullName(fullName) {
  const parts = String(fullName || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" "),
  };
}

export const authService = {
  async register({
    fullName,
    firstName,
    lastName,
    email,
    phone,
    password,
    accountType = "CUSTOMER",
  }) {
    const derived = splitFullName(fullName);
    const resolvedFirstName = String(firstName ?? derived.firstName).trim();
    const resolvedLastName = String(lastName ?? derived.lastName).trim();
    const resolvedPhone = String(phone || "")
      .trim()
      .replace(/\s+/g, "");

    const payload = {
      first_name: resolvedFirstName,
      email: String(email || "").trim(),
      password,
      account_type: accountType,
    };

    if (resolvedLastName) {
      payload.last_name = resolvedLastName;
    }
    if (resolvedPhone) {
      payload.phone = resolvedPhone;
    }

    const response = await apiClient.post("/auth/register", payload);
    const responseData = response.data;

    if (responseData?.success === false) {
      throw new Error(responseData.message || "Registration failed.");
    }

    await persistAuthSession(responseData, () => this.getMe());
    return responseData;
  },

  async login(identifier, password, deviceType) {
    const guestToken = getStoredGuestToken();
    const payload = {
      identifier: String(identifier || "").trim(),
      password,
      device_type: detectDeviceType(deviceType),
    };
    if (guestToken) {
      payload.guest_token = guestToken;
    }

    const response = await apiClient.post("/auth/login", payload);

    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Invalid credentials.");
    }

    await persistAuthSession(responseData, () => this.getMe());
    clearGuestToken();
    return responseData;
  },

  async forgotPassword(email) {
    const response = await apiClient.post("/auth/forgot-password", {
      email: String(email || "").trim(),
    });

    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to send OTP.");
    }

    return responseData;
  },

  async resetPassword({ email, otp, newPassword }) {
    const response = await apiClient.post("/auth/reset-password", {
      email: String(email || "").trim(),
      otp: String(otp || "").trim(),
      new_password: newPassword,
    });

    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to reset password.");
    }

    clearAuthStorage();
    return responseData;
  },

  async getMe(config = {}) {
    const response = await apiClient.get("/auth/me", config);
    const user = extractUserPayload(response.data);
    if (user) {
      setStoredUser(user);
    }
    return response.data;
  },

  async changePassword({ current_password, new_password }, config = {}) {
    const response = await apiClient.put(
      "/auth/change-password",
      {
        current_password,
        new_password,
      },
      config
    );
    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to change password.");
    }
    clearAuthStorage();
    return responseData;
  },

  async getAddresses(config = {}) {
    const response = await apiClient.get("/auth/addresses", config);
    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to load addresses.");
    }
    return responseData;
  },

  async getAddressById(addressId, config = {}) {
    const response = await apiClient.get(
      `/auth/addresses/${encodeURIComponent(addressId)}`,
      config
    );
    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to load address.");
    }
    return responseData;
  },

  async createAddress(payload, config = {}) {
    const response = await apiClient.post("/auth/addresses", payload, config);
    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to create address.");
    }
    return responseData;
  },

  async updateAddress(addressId, payload, config = {}) {
    const response = await apiClient.put(
      `/auth/addresses/${encodeURIComponent(addressId)}`,
      payload,
      config
    );
    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to update address.");
    }
    return responseData;
  },

  async setDefaultAddress(addressId, config = {}) {
    const response = await apiClient.patch(
      `/auth/addresses/${encodeURIComponent(addressId)}/default`,
      undefined,
      config
    );
    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(
        responseData.message || "Failed to set default address."
      );
    }
    return responseData;
  },

  async deleteAddress(addressId, config = {}) {
    const response = await apiClient.delete(
      `/auth/addresses/${encodeURIComponent(addressId)}`,
      config
    );
    const responseData = response.data;
    if (responseData?.success === false) {
      throw new Error(responseData.message || "Failed to delete address.");
    }
    return responseData;
  },

  async refreshToken() {
    const response = await apiClient.post("/auth/refresh-token", undefined, {
      _skipAuthRefresh: true,
    });
    const token = extractAccessToken(response.data);
    if (token) {
      setStoredAuthToken(token);
    }
    return response.data;
  },

  async logout() {
    try {
      if (getStoredAuthToken()) {
        await apiClient.post("/auth/logout");
      }
    } catch (error) {
      console.warn("[Auth Logout]:", getApiErrorMessage(error, "Logout request failed."));
    } finally {
      clearAuthStorage();
    }
  },

  getToken() {
    return getStoredAuthToken();
  },

  getCurrentUser() {
    if (typeof window === "undefined") return null;
    const stored =
      localStorage.getItem(AUTH_USER_KEY) ||
      sessionStorage.getItem(AUTH_USER_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  },

  isAuthenticated() {
    return Boolean(getStoredAuthToken());
  },
};

export default authService;
