import apiClient from "./axios";
import { extractImageGallery } from "./productBoxService";

function unwrapResponseData(response) {
  return response?.data?.data ?? response?.data ?? null;
}

function extractArray(payload, candidateKeys = []) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (!payload || typeof payload !== "object") {
    return [];
  }

  for (const key of candidateKeys) {
    if (Array.isArray(payload[key])) {
      return payload[key];
    }
  }

  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload.rows)) return payload.rows;
  if (Array.isArray(payload.data)) return payload.data;

  return [];
}

export function normalizeMixzoSubcategory(item) {
  if (!item || typeof item !== "object") {
    return null;
  }

  return {
    id: item.id || "",
    name: item.name || item.title || "",
    slug: item.slug || "",
    description: item.description || "",
    image: item.image_url || item.image || "",
    category_id: item.category_id ?? item.category?.id ?? "",
    category_name: item.category_name ?? item.category?.name ?? "",
    sort_order: Number(item.sort_order ?? 0) || 0,
    is_active: item.is_active ?? true,
    raw: item,
  };
}

export function normalizeMixzoCategory(item) {
  if (!item || typeof item !== "object") {
    return null;
  }

  const rawSubcategories = extractArray(item.subcategories || item.children, [
    "subcategories",
    "children",
  ]);

  return {
    id: item.id || "",
    name: item.name || item.title || "",
    slug: item.slug || "",
    description: item.description || "",
    image: item.image_url || item.image || "",
    sort_order: Number(item.sort_order ?? 0) || 0,
    is_active: item.is_active ?? true,
    subcategories: rawSubcategories
      .map(normalizeMixzoSubcategory)
      .filter(Boolean),
    raw: item,
  };
}

export function normalizeMixzoProduct(item) {
  if (!item || typeof item !== "object") {
    return null;
  }

  const images = extractImageGallery(
    item.images,
    item.image_url || item.image || item.thumbnail || ""
  );

  const rawPrice = item.price ?? item.unit_price ?? 0;
  const price = Number.isFinite(Number(rawPrice)) ? Number(rawPrice) : 0;

  const rawCompareAt = item.compare_at_price;
  const compareAtPrice =
    rawCompareAt !== null &&
    rawCompareAt !== undefined &&
    Number.isFinite(Number(rawCompareAt))
      ? Number(rawCompareAt)
      : null;

  return {
    id: item.id || "",
    name: item.name || item.title || "",
    slug: item.slug || "",
    sku: item.sku || "",
    description: item.description || "",
    short_description: item.short_description || "",
    price,
    compare_at_price: compareAtPrice,
    image: images[0] || item.image_url || item.image || "",
    images,
    category_id: item.category_id ?? item.category?.id ?? "",
    category: item.category_name ?? item.category?.name ?? "",
    subcategory_id: item.subcategory_id ?? item.subcategory?.id ?? "",
    subcategory: item.subcategory_name ?? item.subcategory?.name ?? "",
    city: item.city || "",
    in_stock: item.in_stock ?? item.is_in_stock ?? true,
    stock_quantity:
      item.stock_quantity !== undefined && item.stock_quantity !== null
        ? Number(item.stock_quantity)
        : null,
    is_featured: Boolean(item.is_featured),
    is_active: item.is_active ?? true,
    raw: item,
  };
}

export function normalizeBoxTemplate(item) {
  if (!item || typeof item !== "object") {
    return null;
  }

  const minItems = Math.max(1, Number(item.min_items ?? item.minItems ?? 1) || 1);
  const rawMax = Number(item.max_items ?? item.maxItems ?? minItems) || minItems;
  const maxItems = Math.max(minItems, rawMax);

  const rawAllowed = extractArray(
    item.allowed_products || item.allowedProducts || item.products,
    ["allowed_products", "products", "items"]
  );

  const allowedProducts = rawAllowed
    .map((entry) => normalizeMixzoProduct(entry?.product || entry))
    .filter(Boolean);

  return {
    id: item.id || "",
    name: item.name || item.title || "Custom MIXZO Box",
    description: item.description || "",
    min_items: minItems,
    max_items: maxItems,
    base_price: Number(item.base_price ?? item.price ?? 0) || 0,
    image: item.image_url || item.image || "",
    is_active: item.is_active ?? true,
    allowed_products: allowedProducts,
    raw: item,
  };
}

function buildCleanParams(params = {}) {
  const cleaned = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      cleaned[key] = value;
    }
  });
  return cleaned;
}

export const mixzoService = {
  async getCategories(params = {}) {
    const response = await apiClient.get("/mixzo/categories", {
      params: buildCleanParams(params),
    });
    const data = unwrapResponseData(response);
    return extractArray(data, ["categories"])
      .map(normalizeMixzoCategory)
      .filter(Boolean);
  },

  async getCategoryById(id) {
    const response = await apiClient.get(`/mixzo/categories/${id}`);
    const data = unwrapResponseData(response);
    return normalizeMixzoCategory(data?.category || data);
  },

  async getSubcategories(params = {}) {
    const response = await apiClient.get("/mixzo/subcategories", {
      params: buildCleanParams(params),
    });
    const data = unwrapResponseData(response);
    return extractArray(data, ["subcategories"])
      .map(normalizeMixzoSubcategory)
      .filter(Boolean);
  },

  async getSubcategoryById(id) {
    const response = await apiClient.get(`/mixzo/subcategories/${id}`);
    const data = unwrapResponseData(response);
    return normalizeMixzoSubcategory(data?.subcategory || data);
  },

  async getProducts(params = {}) {
    const response = await apiClient.get("/mixzo/products", {
      params: buildCleanParams(params),
    });
    const data = unwrapResponseData(response);
    const products = extractArray(data, ["products"])
      .map(normalizeMixzoProduct)
      .filter(Boolean);

    return {
      products,
      pagination:
        data?.pagination ||
        response?.data?.pagination || {
          total: products.length,
          page: Number(params.page || 1),
          limit: Number(params.limit || 20),
        },
      raw: data,
    };
  },

  async getProductsByCategory(categoryId, params = {}) {
    const response = await apiClient.get(`/mixzo/products/category/${categoryId}`, {
      params: buildCleanParams(params),
    });
    const data = unwrapResponseData(response);
    const products = extractArray(data, ["products"])
      .map(normalizeMixzoProduct)
      .filter(Boolean);

    return {
      products,
      pagination: data?.pagination || response?.data?.pagination || null,
      raw: data,
    };
  },

  async getProductsBySubcategory(subcategoryId, params = {}) {
    const response = await apiClient.get(
      `/mixzo/products/subcategory/${subcategoryId}`,
      {
        params: buildCleanParams(params),
      }
    );
    const data = unwrapResponseData(response);
    const products = extractArray(data, ["products"])
      .map(normalizeMixzoProduct)
      .filter(Boolean);

    return {
      products,
      pagination: data?.pagination || response?.data?.pagination || null,
      raw: data,
    };
  },

  async getProductById(id) {
    const response = await apiClient.get(`/mixzo/products/${id}`);
    const data = unwrapResponseData(response);
    return normalizeMixzoProduct(data?.product || data);
  },

  async getBoxTemplates(params = {}) {
    const response = await apiClient.get("/mixzo/box-templates", {
      params: buildCleanParams(params),
    });
    const data = unwrapResponseData(response);
    return extractArray(data, ["box_templates", "boxTemplates", "templates"])
      .map(normalizeBoxTemplate)
      .filter(Boolean);
  },

  async getBoxTemplateById(id) {
    const response = await apiClient.get(`/mixzo/box-templates/${id}`);
    const data = unwrapResponseData(response);
    return normalizeBoxTemplate(
      data?.box_template || data?.boxTemplate || data?.template || data
    );
  },

  async createCustomBox(payload) {
    const response = await apiClient.post("/mixzo/custom-boxes", payload);
    const data = unwrapResponseData(response);
    const box = data?.custom_box || data?.customBox || data?.box || data;

    return {
      id: box?.id || "",
      status: box?.status || "",
      template_id: box?.template_id || payload?.template_id || "",
      box_name: box?.box_name || payload?.box_name || "",
      quantity: Number(box?.quantity ?? payload?.quantity ?? 1) || 1,
      items: Array.isArray(box?.items) ? box.items : payload?.items || [],
      total_price: Number(box?.total_price ?? box?.price ?? 0) || 0,
      raw: box,
    };
  },

  async getMyCustomBoxes(params = {}) {
    const response = await apiClient.get("/mixzo/custom-boxes/my-boxes", {
      params: buildCleanParams(params),
    });
    const data = unwrapResponseData(response);
    return extractArray(data, ["custom_boxes", "customBoxes", "boxes"]);
  },

  async getCustomBoxById(id) {
    const response = await apiClient.get(`/mixzo/custom-boxes/${id}`);
    const data = unwrapResponseData(response);
    return data?.custom_box || data?.customBox || data;
  },

  async deleteCustomBox(id) {
    const response = await apiClient.delete(`/mixzo/custom-boxes/${id}`);
    return unwrapResponseData(response);
  },
};
