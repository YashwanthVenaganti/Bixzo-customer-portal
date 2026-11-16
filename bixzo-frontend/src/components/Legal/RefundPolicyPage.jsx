"use client";

import React from "react";
import Head from "next/head";
import { Box, Container } from "@mui/material";
import LegalHero from "./LegalHero";
import LegalNavTabs from "./LegalNavTabs";
import LegalContentSection from "./LegalContentSection";
import LegalHelpBanner from "./LegalHelpBanner";
import { refundPolicyData } from "./legalData";

export default function RefundPolicyPage() {
  return (
    <>
      <Head>
        <title>
          10.04 Cancellation & Refund Policy - Transparent & Fair Resolution | BIXZO
        </title>
        <meta
          name="description"
          content="Understand BIXZO's order cancellation windows, refund processing timeline, and resolutions for damaged or incomplete deliveries."
        />
        <meta
          property="og:title"
          content="10.04 Cancellation & Refund Policy - Transparent & Fair Resolution | BIXZO"
        />
        <meta
          property="og:description"
          content="Understand guidelines governing order cancellations, preparation status, quality resolutions, and payment reversals."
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
          code={refundPolicyData.code}
          title={refundPolicyData.title}
          heroSubtitle={refundPolicyData.heroSubtitle}
          heroDescription={refundPolicyData.heroDescription}
          lastUpdated={refundPolicyData.lastUpdated}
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
          <LegalNavTabs activeId="refund-policy" />

          {/* Refund Clauses (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalContentSection
            sections={refundPolicyData.sections}
            policyCode={refundPolicyData.code}
            policyTitle={refundPolicyData.title}
          />

          {/* Assistance Banner (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalHelpBanner />
        </Container>
      </Box>
    </>
  );
}
