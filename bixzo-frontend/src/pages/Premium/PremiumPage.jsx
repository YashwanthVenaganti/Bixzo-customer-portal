"use client";

import React from "react";
import { BoxCatalogPage } from "@/components/BoxPage";
import { SEO_ENTITY_TYPES } from "@/api";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function PremiumPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Premium",
    "Premium"
  );

  return (
    <BoxCatalogPage
      categorySlug="premium"
      heroTitle={"Premium\nIndulgence."}
      heroSubtitle="Exquisite treats curated for life's special moments."
      heroImage="/premium.png"
      heroImageAlt="Premium BIXZO gift boxes"
      fallbackLabel="CURATED PREMIUM BOX"
    />
  );
}