import apiClient, { clearGuestToken, setStoredGuestToken } from "./axios";

function syncGuestTokenFromResponse(responseData) {
  const payload =
    responseData?.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData;
  if (!payload || typeof payload !== "object") return;

  if (payload.is_guest === false) {
    clearGuestToken();
    return;
  }

  const guestToken =
    payload.guest_token ||
    payload.cart?.guest_token ||
    responseData?.guest_token;

  if (typeof guestToken === "string" && guestToken.trim()) {
    setStoredGuestToken(guestToken.trim());
  }
}

function extractCartItemsArray(responseData) {
  if (!responseData || typeof responseData !== "object") return [];
  const payload =
    responseData.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData;

  if (Array.isArray(responseData.data)) return responseData.data;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload.cart?.items)) return payload.cart.items;
  if (Array.isArray(responseData.items)) return responseData.items;
  if (Array.isArray(responseData)) return responseData;

  if (payload.item && typeof payload.item === "object" && payload.item.id) {
    return [payload.item];
  }
  if (
    payload.id &&
    (payload.reference_id || payload.product_id || payload.quantity != null)
  ) {
    return [payload];
  }
  return [];
}

export function findCartItemByReference(responseData, referenceId) {
  if (!referenceId) return null;
  const target = String(referenceId);
  const items = extractCartItemsArray(responseData);

  return (
    items.find(
      (item) =>
        String(
          item?.reference_id ??
            item?.product_id ??
            item?.product?.id ??
            item?.product_box_id ??
            item?.product_box?.id ??
            ""
        ) === target
    ) || null
  );
}

function resolveSnapshotImage(snap, item) {
  const candidates = [
    snap?.image_url,
    snap?.image,
    snap?.template?.image_url,
    snap?.template?.image,
    snap?.box_template?.image_url,
    snap?.box_template?.image,
    item?.image_url,
    item?.image,
  ];
  if (Array.isArray(snap?.images) && snap.images.length > 0) {
    const first = snap.images[0];
    candidates.push(
      typeof first === "string" ? first : first?.image_url || first?.url
    );
  }
  return candidates.find((val) => typeof val === "string" && val.trim()) || "/kids.svg";
}

function resolveSnapshotSubtext(snap, item) {
  if (Array.isArray(snap?.items) && snap.items.length > 0) {
    const names = snap.items
      .map(
        (entry) =>
          entry?.name ||
          entry?.product?.name ||
          entry?.mixzo_product?.name ||
          entry?.MixzoProduct?.name
      )
      .filter(Boolean);
    if (names.length > 0) {
      return names.slice(0, 3).join(", ");
    }
  }
  return (
    snap?.subcategory ||
    snap?.short_description ||
    snap?.box_name ||
    item?.item_type?.replaceAll("_", " ") ||
    ""
  );
}

export function normalizeCartItem(item) {
  if (!item || typeof item !== "object") return null;
  const hydratedSource =
    (item.product_box && typeof item.product_box === "object"
      ? item.product_box
      : null) ||
    (item.mixzo_custom_box && typeof item.mixzo_custom_box === "object"
      ? item.mixzo_custom_box
      : null) ||
    (item.product && typeof item.product === "object" ? item.product : null) ||
    (item.mixzo_product && typeof item.mixzo_product === "object"
      ? item.mixzo_product
      : null) ||
    {};
  const itemSnapshot =
    item.item_snapshot && typeof item.item_snapshot === "object"
      ? item.item_snapshot
      : {};
  const snap = { ...hydratedSource, ...itemSnapshot };

  const quantity = Math.max(1, Number(item.quantity ?? 1) || 1);
  const rawUnitPrice = Number(
    item.discounted_unit_price ?? item.unit_price ?? snap.price ?? item.price ?? 0
  );
  const unitPrice = Number.isFinite(rawUnitPrice) ? rawUnitPrice : 0;

  const rawLineTotal = Number(
    item.discounted_line_total ?? item.line_total ?? unitPrice * quantity
  );
  const lineTotal = Number.isFinite(rawLineTotal)
    ? rawLineTotal
    : unitPrice * quantity;

  const itemType = item.item_type || "BIXZO_PRODUCT";
  const tag =
    itemType === "MIXZO_CUSTOM_BOX" || itemType === "MIXZO_PRODUCT"
      ? "MIXZO"
      : null;

  return {
    ...item,
    id: item.id,
    reference_id: item.reference_id ?? item.product_id ?? null,
    item_type: itemType,
    name: snap.name || snap.box_name || snap.title || item.name || "BIXZO Box",
    image: resolveSnapshotImage(snap, item),
    subtext: resolveSnapshotSubtext(snap, item),
    price: unitPrice,
    unit_price: Number(item.unit_price ?? unitPrice) || unitPrice,
    quantity,
    subtotal: lineTotal,
    line_total: Number(item.line_total ?? lineTotal) || lineTotal,
    discount_amount: Number(item.discount_amount ?? 0) || 0,
    tag,
  };
}

export function normalizeCartResponse(responseData) {
  const payload =
    responseData?.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData || {};

  const rawItems = extractCartItemsArray(responseData);
  const items = rawItems.map(normalizeCartItem).filter(Boolean);

  const computedSubtotal = items.reduce(
    (sum, item) => sum + (Number(item.line_total ?? item.subtotal) || 0),
    0
  );

  const subtotal =
    payload.subtotal != null ? Number(payload.subtotal) : computedSubtotal;
  const discountAmount =
    payload.discount_amount != null ? Number(payload.discount_amount) : 0;
  const totalAfterDiscount =
    payload.total_after_discount != null
      ? Number(payload.total_after_discount)
      : Math.max(0, subtotal - discountAmount);

  return {
    items,
    subtotal: Number.isFinite(subtotal) ? subtotal : 0,
    discount_amount: Number.isFinite(discountAmount) ? discountAmount : 0,
    total_after_discount: Number.isFinite(totalAfterDiscount)
      ? totalAfterDiscount
      : 0,
    coupon: payload.coupon || null,
    total_items: Number(payload.total_items ?? items.length) || 0,
    is_guest: Boolean(payload.is_guest),
    requires_login_for_checkout: Boolean(payload.requires_login_for_checkout),
    guest_token: payload.guest_token || null,
  };
}

export const cartService = {
  async getCart(config = {}) {
    const response = await apiClient.get("/orders/cart", config);
    syncGuestTokenFromResponse(response.data);
    return response.data;
  },

  async addCartItem(
    { item_type = "PRODUCT_BOX", reference_id, quantity = 1 },
    config = {}
  ) {
    const response = await apiClient.post(
      "/orders/cart/items",
      {
        item_type,
        reference_id,
        quantity,
      },
      config
    );
    syncGuestTokenFromResponse(response.data);
    return response.data;
  },

  async updateCartItem(itemId, quantity, config = {}) {
    const response = await apiClient.put(
      `/orders/cart/items/${encodeURIComponent(itemId)}`,
      { quantity },
      config
    );
    syncGuestTokenFromResponse(response.data);
    return response.data;
  },

  async removeCartItem(itemId, config = {}) {
    const response = await apiClient.delete(
      `/orders/cart/items/${encodeURIComponent(itemId)}`,
      config
    );
    syncGuestTokenFromResponse(response.data);
    return response.data;
  },

  async clearCart(config = {}) {
    const response = await apiClient.delete("/orders/cart", config);
    syncGuestTokenFromResponse(response.data);
    return response.data;
  },

  async applyCoupon(code, config = {}) {
    const response = await apiClient.post(
      "/orders/cart/apply-coupon",
      { code: String(code || "").trim() },
      config
    );
    return response.data;
  },

  async removeCoupon(config = {}) {
    const response = await apiClient.delete(
      "/orders/cart/remove-coupon",
      config
    );
    return response.data;
  },
};

export default cartService;
