"use client";

import React from "react";
import Head from "next/head";
import { Box, Container } from "@mui/material";
import LegalHero from "./LegalHero";
import LegalNavTabs from "./LegalNavTabs";
import LegalContentSection from "./LegalContentSection";
import LegalHelpBanner from "./LegalHelpBanner";
import { shippingPolicyData } from "./legalData";

export default function ShippingPolicyPage() {
  return (
    <>
      <Head>
        <title>
          10.03 Shipping & Delivery Policy - Safe, Fresh & Prompt Dispatch | BIXZO
        </title>
        <meta
          name="description"
          content="Learn about BIXZO's shipping and delivery timelines, 10-hour advance ordering policy, and city coverage across Hyderabad and Bengaluru."
        />
        <meta
          property="og:title"
          content="10.03 Shipping & Delivery Policy - Safe, Fresh & Prompt Dispatch | BIXZO"
        />
        <meta
          property="og:description"
          content="All orders must be placed at least 10 hours before the preferred delivery time. Delivering in Hyderabad and Bengaluru."
        />
      </Head>

      <Box
        component="main"
        sx={{
          width: "100%",
          backgroundColor: "#FAFAF8",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        {/* 1. Hero Header */}
        <LegalHero
          code={shippingPolicyData.code}
          title={shippingPolicyData.title}
          heroSubtitle={shippingPolicyData.heroSubtitle}
          heroDescription={shippingPolicyData.heroDescription}
          lastUpdated={shippingPolicyData.lastUpdated}
        />

        {/* 2. Main Content Container - Full Width without maxWidth */}
        <Container
          maxWidth={false}
          sx={{
            width: "100% !important",
            py: { xs: "28px !important", md: "44px !important" },
            px: {
              xs: "16px !important",
              sm: "24px !important",
              md: "36px !important",
              lg: "48px !important",
            },
            boxSizing: "border-box !important",
          }}
        >
          {/* Quick Policy Switcher (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalNavTabs activeId="shipping-policy" />

          {/* Shipping Clauses (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalContentSection
            sections={shippingPolicyData.sections}
            policyCode={shippingPolicyData.code}
            policyTitle={shippingPolicyData.title}
          />

          {/* Assistance Banner (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalHelpBanner />
        </Container>
      </Box>
    </>
  );
}
