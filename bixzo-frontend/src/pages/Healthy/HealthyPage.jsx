"use client";

import React from "react";
import { BoxCatalogPage } from "@/components/BoxPage";
import { SEO_ENTITY_TYPES } from "@/api";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function HealthyPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Healthy",
    "Healthy"
  );

  return (
    <BoxCatalogPage
      categorySlug="healthy"
      heroTitle={"Healthy\nHappiness."}
      heroSubtitle="Wholesome bites and nourishing treats for every day."
      heroImage="/healthy.png"
      heroImageAlt="Healthy BIXZO snack boxes"
      fallbackLabel="CURATED HEALTHY BOX"
    />
  );
}