import apiClient from "./axios";

const DEFAULT_BOX_IMAGE = "/kids.svg";

export function extractImageGallery(images, primaryFallback = "") {
  const sorted = Array.isArray(images)
    ? [...images].sort((a, b) => {
        const primaryDiff =
          Number(Boolean(b?.is_primary)) - Number(Boolean(a?.is_primary));
        if (primaryDiff !== 0) return primaryDiff;
        return Number(a?.display_order ?? 0) - Number(b?.display_order ?? 0);
      })
    : [];

  const urls = sorted
    .map((img) =>
      typeof img === "string" ? img : img?.image_url || img?.url || ""
    )
    .filter(Boolean);

  if (primaryFallback && !urls.includes(primaryFallback)) {
    return [primaryFallback, ...urls];
  }
  return urls;
}

function normalizeBoxItem(item) {
  if (!item || typeof item !== "object") return null;
  const prod =
    (item.product && typeof item.product === "object" ? item.product : null) ||
    (item.Product && typeof item.Product === "object" ? item.Product : null) ||
    item;
  const images = extractImageGallery(
    prod.images || prod.ProductImages || prod.product_images || prod.productImages,
    prod.image_url || prod.image || ""
  );
  const priceValue = Number(
    prod.sale_price ?? prod.base_price ?? prod.price ?? item.price ?? 0
  );

  return {
    id: prod.id || item.product_id || item.id,
    name: prod.name || prod.title || item.name || "Snack Item",
    price: Number.isFinite(priceValue) ? priceValue : 0,
    image: images[0] || DEFAULT_BOX_IMAGE,
    quantity: Number(item.quantity ?? 1) || 1,
  };
}

function normalizeCustomizedBoxItem(item) {
  if (!item || typeof item !== "object") return null;
  const prod =
    (item.product && typeof item.product === "object" ? item.product : null) ||
    (item.Product && typeof item.Product === "object" ? item.Product : null) ||
    {};
  const images = extractImageGallery(
    prod.images || prod.ProductImages || prod.product_images || prod.productImages,
    prod.image_url || prod.image || item.image_url || item.image || ""
  );
  const unitPrice = Number(
    item.unit_price ?? prod.sale_price ?? prod.base_price ?? prod.price ?? 0
  );
  const quantity = Math.max(1, Number(item.quantity ?? 1) || 1);
  const lineTotal = Number(item.line_total ?? unitPrice * quantity);

  return {
    id: item.id || item.product_id || prod.id,
    product_id: item.product_id || prod.id || item.id,
    name: prod.name || prod.title || item.name || "Snack Item",
    quantity,
    original_quantity: Number(item.original_quantity ?? 0) || 0,
    unit_price: Number.isFinite(unitPrice) ? unitPrice : 0,
    line_total: Number.isFinite(lineTotal) ? lineTotal : 0,
    is_extra: Boolean(item.is_extra),
    sort_order: Number(item.sort_order ?? 0) || 0,
    image: images[0] || DEFAULT_BOX_IMAGE,
    product: item.product || item.Product || null,
  };
}

export function normalizeCustomizedProductBox(raw) {
  if (!raw || typeof raw !== "object") return null;
  const payload =
    raw.data && typeof raw.data === "object" && !Array.isArray(raw.data)
      ? raw.data
      : raw;

  const boxObj =
    payload.productBox || payload.product_box || payload.ProductBox || null;

  const basePrice = Number(
    payload.base_price ?? boxObj?.price ?? payload.price ?? 0
  );
  const removedAmount = Number(payload.removed_amount ?? 0);
  const extraAmount = Number(payload.extra_amount ?? 0);
  const totalPrice = Number(
    payload.total_price ?? payload.price ?? basePrice
  );

  const rawItems = Array.isArray(payload.items)
    ? payload.items
    : Array.isArray(boxObj?.items)
    ? boxObj.items
    : [];

  const items = rawItems.map(normalizeCustomizedBoxItem).filter(Boolean);

  return {
    id: payload.id || boxObj?.id || "",
    user_id: payload.user_id || "",
    product_box_id: payload.product_box_id || boxObj?.id || "",
    base_price: Number.isFinite(basePrice) ? basePrice : 0,
    removed_amount: Number.isFinite(removedAmount) ? removedAmount : 0,
    extra_amount: Number.isFinite(extraAmount) ? extraAmount : 0,
    total_price: Number.isFinite(totalPrice) ? totalPrice : 0,
    price: Number.isFinite(totalPrice) ? totalPrice : 0,
    status: payload.status || "ACTIVE",
    productBox: boxObj,
    items,
  };
}

export function normalizeProductBox(box) {
  if (!box || typeof box !== "object") return null;

  const gallery = extractImageGallery(
    box.images,
    box.image_url || box.image || ""
  );
  const primaryImage = gallery[0] || DEFAULT_BOX_IMAGE;

  const parsedPrice = Number(box.sale_price ?? box.price ?? box.base_price);
  const parsedCompareAt =
    box.compare_at_price != null ? Number(box.compare_at_price) : null;

  const categoryName =
    typeof box.category === "string"
      ? box.category
      : box.category?.name || box.ProductBoxCategory?.name || "";

  const resolvedSubcategory =
    (typeof box.subcategory === "string"
      ? box.subcategory
      : box.subcategory?.name) ||
    box.subcategory_details?.name ||
    box.subcategoryObj?.name ||
    box.Subcategory?.name ||
    "";

  const resolvedSubSubcategory =
    (typeof box.sub_subcategory_label === "string"
      ? box.sub_subcategory_label.trim()
      : "") ||
    (typeof box.sub_subcategory === "string"
      ? box.sub_subcategory.trim()
      : box.sub_subcategory?.name) ||
    box.sub_subcategory_details?.name ||
    box.subSubcategory?.name ||
    box.SubSubcategory?.name ||
    "";

  const resolvedType =
    box.type ||
    resolvedSubcategory ||
    "Veg";

  const boxItems = Array.isArray(box.items)
    ? box.items.map(normalizeBoxItem).filter(Boolean)
    : [];

  return {
    ...box,
    id: box.id ?? box.slug ?? box.sku,
    title: box.name || box.title || "",
    name: box.name || box.title || "",
    slug: box.slug || "",
    sku: box.sku || "",
    price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
    compareAtPrice: Number.isFinite(parsedCompareAt) ? parsedCompareAt : null,
    image: primaryImage,
    images: gallery.length > 0 ? gallery : [primaryImage],
    description: box.description || box.short_description || "",
    shortDescription: box.short_description || "",
    category: categoryName,
    type: resolvedType,
    category_id: box.category_id || box.category?.id || null,
    subcategory_id:
      box.subcategory_id ||
      box.subcategory_details?.id ||
      box.subcategoryObj?.id ||
      box.Subcategory?.id ||
      null,
    sub_subcategory_id:
      box.sub_subcategory_id ||
      box.sub_subcategory_details?.id ||
      box.subSubcategory?.id ||
      box.SubSubcategory?.id ||
      null,
    subcategory: resolvedSubcategory,
    sub_subcategory: resolvedSubSubcategory,
    sub_subcategory_label: resolvedSubSubcategory,
    city: box.city || "",
    boxItems,
    isFeatured: Boolean(box.is_featured ?? box.isFeatured),
    sortOrder: Number(box.sort_order ?? box.sortOrder ?? 0),
    createdAt: box.created_at || box.createdAt || null,
    source: box.source || "box",
    item_type: box.item_type || "PRODUCT_BOX",
  };
}

function extractArray(candidate) {
  return Array.isArray(candidate) ? candidate : null;
}

function extractProductBoxesResponse(responseData, requestedPage, requestedLimit) {
  const payload =
    responseData?.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData;

  const rawItems =
    extractArray(responseData?.data) ||
    extractArray(payload?.productBoxes) ||
    extractArray(payload?.product_boxes) ||
    extractArray(payload?.boxes) ||
    extractArray(payload?.items) ||
    extractArray(payload?.rows) ||
    extractArray(responseData?.productBoxes) ||
    extractArray(responseData?.items) ||
    extractArray(responseData?.rows) ||
    extractArray(responseData) ||
    [];

  const items = rawItems.map(normalizeProductBox).filter(Boolean);

  const meta =
    payload?.pagination ||
    payload?.meta ||
    responseData?.pagination ||
    responseData?.meta ||
    {};

  const page = Number(
    meta.page ?? meta.currentPage ?? meta.current_page ?? payload?.page ?? requestedPage
  );
  const limit = Number(meta.limit ?? meta.perPage ?? payload?.limit ?? requestedLimit);
  const totalCandidate =
    meta.total ??
    meta.totalCount ??
    meta.total_count ??
    meta.totalItems ??
    meta.total_items ??
    meta.count ??
    payload?.total ??
    payload?.count;
  const total = totalCandidate != null ? Number(totalCandidate) : null;

  const totalPagesCandidate =
    meta.totalPages ?? meta.total_pages ?? meta.pages ?? payload?.totalPages;
  const totalPages =
    totalPagesCandidate != null
      ? Number(totalPagesCandidate)
      : total != null && limit > 0
      ? Math.ceil(total / limit)
      : null;

  const explicitHasMore =
    meta.hasNextPage ?? meta.has_next_page ?? meta.hasMore ?? payload?.hasNextPage;

  let hasMore;
  if (typeof explicitHasMore === "boolean") {
    hasMore = explicitHasMore;
  } else if (totalPages != null) {
    hasMore = page < totalPages;
  } else if (total != null) {
    hasMore = page * limit < total;
  } else {
    hasMore = items.length >= limit;
  }

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasMore,
    },
  };
}

function extractCategoriesArray(responseData) {
  const payload =
    responseData?.data && typeof responseData.data === "object"
      ? responseData.data
      : responseData;

  return (
    extractArray(responseData?.data) ||
    extractArray(payload?.categories) ||
    extractArray(payload?.rows) ||
    extractArray(payload?.items) ||
    extractArray(responseData?.categories) ||
    extractArray(responseData) ||
    []
  );
}

function cleanQueryParams(params) {
  const cleaned = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      cleaned[key] = value;
    }
  });
  return cleaned;
}

function sortCategories(list) {
  return [...list].sort(
    (a, b) =>
      Number(a.display_order ?? 0) - Number(b.display_order ?? 0) ||
      String(a.name || "").localeCompare(String(b.name || ""))
  );
}

function flattenCategoryTree(nodes, fallbackParentId = null, map = new Map()) {
  if (!Array.isArray(nodes)) return map;

  nodes.forEach((node) => {
    if (!node || typeof node !== "object" || !node.id) return;
    if (node.is_active === false) return;

    const existing = map.get(node.id);
    const parentId = node.parent_id ?? fallbackParentId ?? existing?.parent_id ?? null;

    map.set(node.id, {
      ...existing,
      ...node,
      parent_id: parentId,
    });

    if (Array.isArray(node.children) && node.children.length > 0) {
      flattenCategoryTree(node.children, node.id, map);
    }
  });

  return map;
}

export const productBoxService = {
  async getProductBoxes(params = {}, config = {}) {
    const requestedPage = Number(params.page) || 1;
    const requestedLimit = Number(params.limit) || 10;

    const query = cleanQueryParams({
      category: params.category,
      category_id: params.category_id,
      subcategory_id: params.subcategory_id,
      sub_subcategory_id: params.sub_subcategory_id,
      subcategory: params.subcategory,
      sub_subcategory: params.sub_subcategory,
      sub_subcategory_label: params.sub_subcategory_label,
      city: params.city,
      featured: params.featured,
      search: params.search,
      status: params.status,
      page: requestedPage,
      limit: requestedLimit,
    });

    const response = await apiClient.get("/product-boxes", {
      ...config,
      params: query,
    });

    return extractProductBoxesResponse(
      response.data,
      requestedPage,
      requestedLimit
    );
  },

  async getProductBoxById(id, config = {}) {
    const encodedId = encodeURIComponent(id);
    let response;
    try {
      response = await apiClient.get(`/product-boxes/${encodedId}`, config);
    } catch (err) {
      if (
        err?.name === "CanceledError" ||
        err?.code === "ERR_CANCELED" ||
        err?.response?.status !== 404
      ) {
        throw err;
      }
      response = await apiClient.get(`/product-boxes/public/${encodedId}`, config);
    }
    const payload = response.data?.data ?? response.data;
    return normalizeProductBox({ ...payload, source: "box" });
  },

  async getProductBoxBySlug(slug, config = {}) {
    const response = await apiClient.get(
      `/product-boxes/slug/${encodeURIComponent(slug)}`,
      config
    );
    const payload = response.data?.data ?? response.data;
    return normalizeProductBox(payload);
  },

  async getCustomizedProductBox(boxId, config = {}) {
    const response = await apiClient.get(
      `/product-boxes/${encodeURIComponent(boxId)}/customise`,
      config
    );
    return normalizeCustomizedProductBox(response.data);
  },

  async addProductToCustomizedBox(
    boxId,
    { product_id, quantity = 1 },
    config = {}
  ) {
    const response = await apiClient.post(
      `/product-boxes/${encodeURIComponent(boxId)}/customise/products`,
      { product_id, quantity },
      config
    );
    return normalizeCustomizedProductBox(response.data);
  },

  async removeProductFromCustomizedBox(boxId, productId, config = {}) {
    const response = await apiClient.delete(
      `/product-boxes/${encodeURIComponent(boxId)}/customise/products/${encodeURIComponent(productId)}`,
      config
    );
    return normalizeCustomizedProductBox(response.data);
  },

  async getPublicCategories(params = {}, config = {}) {
    const query = cleanQueryParams({
      search: params.search,
      parent_id: params.parent_id,
      is_active: params.is_active,
    });

    const response = await apiClient.get("/product-box-categories/public", {
      ...config,
      params: query,
    });

    return extractCategoriesArray(response.data);
  },

  async getPublicCategoryTree(categorySlugOrName, config = {}) {
    const rawCategories = await this.getPublicCategories({}, config);
    const byId = flattenCategoryTree(rawCategories);
    const target = String(categorySlugOrName || "").trim().toLowerCase();

    const allNodes = Array.from(byId.values());
    const level1 =
      allNodes.find(
        (cat) =>
          !cat.parent_id &&
          (String(cat.slug || "").trim().toLowerCase() === target ||
            String(cat.name || "").trim().toLowerCase() === target)
      ) ||
      allNodes.find(
        (cat) =>
          String(cat.slug || "").trim().toLowerCase() === target ||
          String(cat.name || "").trim().toLowerCase() === target
      ) ||
      null;

    if (!level1) {
      return {
        category: null,
        level2: [],
        level3ByParent: {},
        allLevel3: [],
      };
    }

    const level2 = sortCategories(
      allNodes.filter((cat) => cat.parent_id === level1.id)
    );

    const hasEmbeddedLevel3 = level2.some((l2) =>
      allNodes.some((cat) => cat.parent_id === l2.id)
    );

    if (!hasEmbeddedLevel3 && level2.length > 0) {
      const childResponses = await Promise.all(
        level2.map((l2) =>
          this.getPublicCategories({ parent_id: l2.id }, config).catch(() => [])
        )
      );
      childResponses.forEach((children, index) => {
        flattenCategoryTree(children, level2[index].id, byId);
      });
    }

    const updatedNodes = Array.from(byId.values());
    const level3ByParent = {};
    const seenLevel3 = new Set();
    const allLevel3 = [];

    level2.forEach((l2) => {
      const children = sortCategories(
        updatedNodes.filter((cat) => cat.parent_id === l2.id)
      );
      level3ByParent[l2.id] = children;
      children.forEach((l3) => {
        if (!seenLevel3.has(l3.id)) {
          seenLevel3.add(l3.id);
          allLevel3.push(l3);
        }
      });
    });

    return {
      category: level1,
      level2,
      level3ByParent,
      allLevel3: sortCategories(allLevel3),
    };
  },
};

export default productBoxService;
