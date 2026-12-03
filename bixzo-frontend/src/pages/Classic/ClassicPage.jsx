"use client";

import React from "react";
import { BoxCatalogPage } from "@/components/BoxPage";
import { SEO_ENTITY_TYPES } from "@/api";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function ClassicPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Classic",
    "Classic"
  );

  return (
    <BoxCatalogPage
      categorySlug="classic"
      heroTitle={"Everyday\nMunches."}
      heroSubtitle="Your go-to snack boxes for casual cravings and any occasion."
      heroImage="/classic.png"
      heroImageAlt="BIXZO everyday snack boxes"
      fallbackLabel="CURATED EVERYDAY BOX"
    />
  );
}