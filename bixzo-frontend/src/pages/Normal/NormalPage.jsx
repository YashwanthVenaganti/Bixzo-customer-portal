"use client";

import React from "react";
import { BoxCatalogPage } from "@/components/BoxPage";
import { SEO_ENTITY_TYPES } from "@/api";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function NormalPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Normal",
    "Normal"
  );

  return (
    <BoxCatalogPage
      categorySlug="normal"
      heroTitle={"Everyday\nMunches."}
      heroSubtitle="Your go-to snack boxes for casual cravings and any occasion."
      heroImage="/normal.png"
      heroImageAlt="BIXZO everyday snack boxes"
      fallbackLabel="CURATED EVERYDAY BOX"
    />
  );
}