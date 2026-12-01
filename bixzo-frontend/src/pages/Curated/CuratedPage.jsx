"use client";

import React, { useEffect } from "react";
import { BoxCatalogPage } from "@/components/BoxPage";
import { seoService, SEO_ENTITY_TYPES } from "@/api";
import usePageSeo from "@/hooks/usePageSeo";

export default function CuratedPage() {
  const { seo } = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Curated Boxes",
    "Curated Boxes"
  );

  return (
    <BoxCatalogPage
      categorySlug="curated-boxes"
      heroTitle={"Curated\nBoxes."}
      heroSubtitle="Handcrafted favourites assembled for every moment."
      heroImage="/curated.png"
      heroImageAlt="Curated BIXZO snack boxes"
      fallbackLabel="CURATED BOX"
    />
  );
}
