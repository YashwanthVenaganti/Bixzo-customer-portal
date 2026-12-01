import apiClient from "./axios";

export const SEO_ENTITY_TYPES = {
  PAGE: "PAGE",
  PRODUCT: "PRODUCT",
  PRODUCT_BOX: "PRODUCT_BOX",
  MIXZO_PRODUCT: "MIXZO_PRODUCT",
  MIXZO_CATEGORY: "MIXZO_CATEGORY",
  MIXZO_TEMPLATE: "MIXZO_TEMPLATE",
};

export const seoService = {
  async getPublicSeoByEntityType(
    entityType = SEO_ENTITY_TYPES.PAGE,
    config = {}
  ) {
    const normalizedEntityType = String(
      entityType || SEO_ENTITY_TYPES.PAGE
    )
      .trim()
      .toUpperCase();

    const response = await apiClient.get(
      `/seo/public/${encodeURIComponent(normalizedEntityType)}`,
      config
    );

    return response.data?.data ?? [];
  },

  async getPublicSeo(
    entityType = SEO_ENTITY_TYPES.PAGE,
    entityId,
    config = {}
  ) {
    const normalizedEntityType = String(
      entityType || SEO_ENTITY_TYPES.PAGE
    )
      .trim()
      .toUpperCase();

    if (!entityId) return null;

    const response = await apiClient.get(
      `/seo/public/${encodeURIComponent(normalizedEntityType)}/${encodeURIComponent(entityId)}`,
      config
    );

    return response.data?.data ?? null;
  },

  async getPublicSeoByTitle(
    entityType = SEO_ENTITY_TYPES.PAGE,
    title,
    config = {}
  ) {
    if (!title?.trim()) return null;
    return this.getPublicSeo(entityType, title.trim(), config);
  },
};

export default seoService;