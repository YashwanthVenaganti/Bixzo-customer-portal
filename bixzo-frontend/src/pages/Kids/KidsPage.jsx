"use client";

import React from "react";
import { BoxCatalogPage } from "@/components/BoxPage";
import { SEO_ENTITY_TYPES } from "@/api";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function KidsPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Kids",
    "Kids"
  );

  return (
    <BoxCatalogPage
      categorySlug="kids"
      heroTitle={"Little\nSmiles."}
      heroSubtitle="Fun favourites curated for little ones."
      heroImage="/kids.svg"
      heroImageAlt="Kids enjoying BIXZO treats"
      fallbackLabel="CURATED KIDS BOX"
    />
  );
}