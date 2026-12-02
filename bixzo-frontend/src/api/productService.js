import apiClient from "./axios";
import {
  extractImageGallery,
  productBoxService,
} from "./productBoxService";

const DEFAULT_PRODUCT_IMAGE = "/kids.svg";

function extractProductsArray(responseData) {
  if (Array.isArray(responseData)) return responseData;
  if (!responseData || typeof responseData !== "object") return [];

  const payload =
    responseData.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData;

  const candidates = [
    responseData.data,
    payload.products,
    payload.items,
    payload.rows,
    responseData.products,
    responseData.items,
    responseData.rows,
  ];

  for (const list of candidates) {
    if (Array.isArray(list)) return list;
  }

  return [];
}

function normalizeCatalogProduct(raw, source = "product") {
  if (!raw || typeof raw !== "object") return null;

  const gallery = extractImageGallery(
    raw.images,
    raw.image_url || raw.image || ""
  );
  const primaryImage = gallery[0] || DEFAULT_PRODUCT_IMAGE;

  const effectivePrice = Number(
    raw.sale_price ?? raw.price ?? raw.base_price ?? 0
  );
  const basePrice =
    raw.base_price != null ? Number(raw.base_price) : null;

  const categoryName =
    typeof raw.category === "string"
      ? raw.category
      : raw.category?.name || "";

  const subcategoryName =
    typeof raw.subcategory === "string"
      ? raw.subcategory
      : raw.subcategory?.name || "";

  const resolvedType =
    raw.type ||
    categoryName ||
    subcategoryName ||
    "Veg";

  return {
    ...raw,
    id: raw.id ?? raw.slug ?? raw.sku,
    title: raw.name || raw.title || "",
    name: raw.name || raw.title || "",
    price: Number.isFinite(effectivePrice) ? effectivePrice : 0,
    basePrice: Number.isFinite(basePrice) ? basePrice : null,
    image: primaryImage,
    images: gallery.length > 0 ? gallery : [primaryImage],
    description: raw.description || raw.short_description || "",
    shortDescription: raw.short_description || "",
    category: categoryName,
    subcategory: subcategoryName,
    type: resolvedType,
    source,
    item_type: source === "mixzo" ? "MIXZO_PRODUCT" : "BIXZO_PRODUCT",
  };
}

export const productService = {
  async getPublicProducts(params = {}, config = {}) {
    const query = {};
    if (params.page != null) query.page = Number(params.page) || 1;
    if (params.limit != null) query.limit = Number(params.limit) || 50;
    if (params.search && String(params.search).trim()) {
      query.search = String(params.search).trim();
    }
    if (params.status) {
      query.status = params.status;
    }

    const requestConfig = {
      ...config,
      params: query,
    };

    let response;
    try {
      response = await apiClient.get("/products/public", requestConfig);
    } catch (err) {
      if (
        err?.name === "CanceledError" ||
        err?.code === "ERR_CANCELED" ||
        err?.response?.status !== 404
      ) {
        throw err;
      }
      response = await apiClient.get("/products", requestConfig);
    }

    const rawList = extractProductsArray(response.data);
    return rawList
      .filter((item) => {
        if (!item || typeof item !== "object") return false;
        if (item.status && String(item.status).toUpperCase() !== "ACTIVE") {
          return false;
        }
        if (item.is_active === false) return false;
        return true;
      })
      .map((item) => normalizeCatalogProduct(item, "product"))
      .filter(Boolean);
  },

  async getPublicProductById(id, config = {}) {
    const response = await apiClient.get(
      `/products/public/${encodeURIComponent(id)}`,
      config
    );
    const payload = response.data?.data ?? response.data;
    return normalizeCatalogProduct(payload, "product");
  },

  async getMixzoProductById(id, config = {}) {
    const response = await apiClient.get(
      `/mixzo/products/${encodeURIComponent(id)}`,
      config
    );
    const payload = response.data?.data ?? response.data;
    return normalizeCatalogProduct(payload, "mixzo");
  },

  async getProductDetailsById(id, source, config = {}) {
    if (source === "box") {
      return productBoxService.getProductBoxById(id, config);
    }
    if (source === "product") {
      return this.getPublicProductById(id, config);
    }
    if (source === "mixzo") {
      return this.getMixzoProductById(id, config);
    }

    const loaders = [
      () => productBoxService.getProductBoxById(id, config),
      () => this.getPublicProductById(id, config),
      () => this.getMixzoProductById(id, config),
    ];

    let lastError = null;
    for (const load of loaders) {
      try {
        return await load();
      } catch (err) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
          throw err;
        }
        lastError = err;
        const status = err?.response?.status;
        if (status && status !== 404 && status !== 400) {
          throw err;
        }
      }
    }

    throw lastError || new Error("Product not found.");
  },
};

export default productService;
