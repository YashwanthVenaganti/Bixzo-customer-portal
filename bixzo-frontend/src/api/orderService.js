import apiClient from "./axios";

export const CHECKOUT_SESSION_KEY = "bixzo_checkout_session";

function resolveItemImage(details, snap, item) {
  const candidates = [
    details?.image_url,
    details?.image,
    snap?.image_url,
    snap?.image,
    item?.image_url,
    item?.image,
  ];

  const imageArrays = [details?.images, snap?.images, item?.images];
  for (const arr of imageArrays) {
    if (Array.isArray(arr) && arr.length > 0) {
      const first = arr[0];
      candidates.push(
        typeof first === "string" ? first : first?.image_url || first?.url
      );
    }
  }

  return (
    candidates.find((val) => typeof val === "string" && val.trim()) ||
    "/kids.svg"
  );
}

function resolveItemSubtext(details, snap, item) {
  const nestedItems = Array.isArray(details?.items)
    ? details.items
    : Array.isArray(snap?.items)
      ? snap.items
      : [];

  if (nestedItems.length > 0) {
    const names = nestedItems
      .map((entry) => entry?.name || entry?.product?.name || entry?.title)
      .filter(Boolean);
    if (names.length > 0) {
      return names.slice(0, 3).join(", ");
    }
  }

  return (
    details?.short_description ||
    details?.subcategory ||
    snap?.short_description ||
    snap?.subcategory ||
    item?.short_description ||
    item?.item_type?.replaceAll("_", " ") ||
    ""
  );
}

export function normalizeCheckoutItem(item) {
  if (!item || typeof item !== "object") return null;

  const details =
    item.details && typeof item.details === "object" ? item.details : {};
  const snap =
    item.item_snapshot && typeof item.item_snapshot === "object"
      ? item.item_snapshot
      : {};

  const quantity = Math.max(1, Number(item.quantity ?? 1) || 1);
  const unitPrice = Number(
    item.unit_price ?? details.price ?? snap.price ?? item.price ?? 0
  );
  const safeUnitPrice = Number.isFinite(unitPrice) ? unitPrice : 0;

  const discountedUnitPrice = Number(
    item.discounted_unit_price ?? safeUnitPrice
  );
  const safeDiscountedUnit = Number.isFinite(discountedUnitPrice)
    ? discountedUnitPrice
    : safeUnitPrice;

  const lineTotal = Number(item.line_total ?? safeUnitPrice * quantity);
  const safeLineTotal = Number.isFinite(lineTotal)
    ? lineTotal
    : safeUnitPrice * quantity;

  const discountedLineTotal = Number(
    item.discounted_line_total ??
      item.price_after_discount ??
      safeDiscountedUnit * quantity
  );
  const safeDiscountedLine = Number.isFinite(discountedLineTotal)
    ? discountedLineTotal
    : safeLineTotal;

  return {
    ...item,
    id: item.id || item.cart_item_id || item.reference_id,
    item_type: item.item_type || "PRODUCT_BOX",
    name:
      details.name ||
      details.box_name ||
      details.title ||
      snap.name ||
      snap.box_name ||
      snap.title ||
      item.name ||
      item.item_name ||
      item.title ||
      "BIXZO Box",
    image: resolveItemImage(details, snap, item),
    subtext: resolveItemSubtext(details, snap, item),
    quantity,
    price: safeDiscountedUnit,
    unit_price: safeUnitPrice,
    discounted_unit_price: safeDiscountedUnit,
    line_total: safeLineTotal,
    discounted_line_total: safeDiscountedLine,
    discount_amount: Number(item.discount_amount ?? 0) || 0,
    compare_at_price:
      item.compare_at_price != null ? Number(item.compare_at_price) : null,
    details,
  };
}

export function normalizeCheckoutResponse(responseData) {
  const payload =
    responseData?.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData || {};

  const combinedRaw = Array.isArray(payload.items)
    ? payload.items
    : [
        ...(Array.isArray(payload.product_boxes) ? payload.product_boxes : []),
        ...(Array.isArray(payload.custom_boxes) ? payload.custom_boxes : []),
        ...(Array.isArray(payload.products) ? payload.products : []),
      ];

  const items = combinedRaw.map(normalizeCheckoutItem).filter(Boolean);
  const pricingRaw =
    payload.pricing && typeof payload.pricing === "object"
      ? payload.pricing
      : {};

  const computedSubtotal = items.reduce(
    (sum, item) => sum + (Number(item.line_total) || 0),
    0
  );

  const subtotal =
    pricingRaw.subtotal != null ? Number(pricingRaw.subtotal) : computedSubtotal;
  const discountAmount =
    pricingRaw.discount_amount != null ? Number(pricingRaw.discount_amount) : 0;
  const shippingAmount =
    pricingRaw.shipping_amount != null ? Number(pricingRaw.shipping_amount) : 0;
  const taxAmount =
    pricingRaw.tax_amount != null ? Number(pricingRaw.tax_amount) : 0;
  const totalAfterDiscount =
    pricingRaw.total_after_discount != null
      ? Number(pricingRaw.total_after_discount)
      : pricingRaw.price_after_discount != null
        ? Number(pricingRaw.price_after_discount)
        : Math.max(0, subtotal - discountAmount);
  const totalAmount =
    pricingRaw.total_amount != null
      ? Number(pricingRaw.total_amount)
      : Math.max(0, totalAfterDiscount + shippingAmount + taxAmount);

  return {
    items,
    product_boxes: Array.isArray(payload.product_boxes)
      ? payload.product_boxes
      : [],
    custom_boxes: Array.isArray(payload.custom_boxes)
      ? payload.custom_boxes
      : [],
    products: Array.isArray(payload.products) ? payload.products : [],
    coupon: payload.coupon || null,
    pricing: {
      currency: pricingRaw.currency || "INR",
      total_items: Number(pricingRaw.total_items ?? items.length) || 0,
      subtotal: Number.isFinite(subtotal) ? subtotal : 0,
      discount_amount: Number.isFinite(discountAmount) ? discountAmount : 0,
      total_after_discount: Number.isFinite(totalAfterDiscount)
        ? totalAfterDiscount
        : 0,
      price_after_discount: Number.isFinite(totalAfterDiscount)
        ? totalAfterDiscount
        : 0,
      shipping_amount: Number.isFinite(shippingAmount) ? shippingAmount : 0,
      tax_amount: Number.isFinite(taxAmount) ? taxAmount : 0,
      total_amount: Number.isFinite(totalAmount) ? totalAmount : 0,
    },
    raw: payload,
  };
}

export function saveCheckoutSession(checkoutResponse, cartItemIds = []) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(
      CHECKOUT_SESSION_KEY,
      JSON.stringify({
        checkoutResponse,
        cartItemIds: Array.isArray(cartItemIds) ? cartItemIds : [],
        savedAt: Date.now(),
      })
    );
  } catch (err) {
    console.warn("Failed to persist checkout session:", err);
  }
}

export function loadCheckoutSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CHECKOUT_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearCheckoutSession() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(CHECKOUT_SESSION_KEY);
  } catch {
  }
}

export const orderService = {
  async proceedToCheckout(
    { cart_item_ids, coupon_code, shipping_amount, tax_amount } = {},
    config = {}
  ) {
    const body = {};

    if (Array.isArray(cart_item_ids) && cart_item_ids.length > 0) {
      body.cart_item_ids = cart_item_ids;
    }
    if (typeof coupon_code === "string" && coupon_code.trim()) {
      body.coupon_code = coupon_code.trim();
    }
    if (typeof shipping_amount === "number" && shipping_amount >= 0) {
      body.shipping_amount = shipping_amount;
    }
    if (typeof tax_amount === "number" && tax_amount >= 0) {
      body.tax_amount = tax_amount;
    }

    const response = await apiClient.post(
      "/orders/proceed-to-checkout",
      body,
      config
    );
    return response.data;
  },

  async saveCheckoutContact(payload, config = {}) {
    const response = await apiClient.post(
      "/orders/checkout/contact",
      payload,
      config
    );
    return response.data;
  },

  async saveCheckoutAddress(payload, config = {}) {
    const response = await apiClient.post(
      "/orders/checkout/address",
      payload,
      config
    );
    return response.data;
  },

  async saveCheckoutSchedule(payload, config = {}) {
    const response = await apiClient.post(
      "/orders/checkout/schedule",
      payload,
      config
    );
    return response.data;
  },

  async getCheckoutSummary(config = {}) {
    const response = await apiClient.get("/orders/checkout/summary", config);
    return response.data;
  },

  async checkoutPay(payload, config = {}) {
    const response = await apiClient.post(
      "/orders/checkout/pay",
      payload,
      config
    );
    return response.data;
  },

  async placeOrder(payload, config = {}) {
    const response = await apiClient.post("/orders", payload, config);
    return response.data;
  },

  async createDummyPaymentSession(orderId, config = {}) {
    const response = await apiClient.post(
      `/payments/dummy/${encodeURIComponent(orderId)}/create`,
      undefined,
      config
    );
    return response.data;
  },

  async simulateDummyPayment(
    transactionId,
    result = "SUCCESS",
    config = {}
  ) {
    const response = await apiClient.post(
      `/payments/dummy/${encodeURIComponent(transactionId)}/simulate`,
      { result },
      config
    );
    return response.data;
  },

  async getMyOrders(
    { page = 1, limit = 10, status, payment_status } = {},
    config = {}
  ) {
    const params = { page, limit };
    if (status) {
      params.status = status;
    }
    if (payment_status) {
      params.payment_status = payment_status;
    }

    const response = await apiClient.get("/orders/my-orders", {
      ...config,
      params: {
        ...params,
        ...(config.params || {}),
      },
    });
    return response.data;
  },

  async cancelOrder(orderId, config = {}) {
    const response = await apiClient.patch(
      `/orders/${encodeURIComponent(orderId)}/cancel`,
      undefined,
      config
    );
    return response.data;
  },

  async getOrderById(orderId, config = {}) {
    const response = await apiClient.get(
      `/orders/${encodeURIComponent(orderId)}`,
      config
    );
    return response.data;
  },

  async getOrderInvoice(orderId, config = {}) {
    const response = await apiClient.get(
      `/orders/${encodeURIComponent(orderId)}/invoice`,
      config
    );
    return response.data;
  },

  async downloadOrderInvoicePdf(orderId, config = {}) {
    const response = await apiClient.get(
      `/orders/${encodeURIComponent(orderId)}/invoice/download`,
      {
        responseType: "blob",
        ...config,
      }
    );
    return response.data;
  },
};

export default orderService;
