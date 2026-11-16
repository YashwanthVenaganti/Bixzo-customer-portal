"use client";

import React from "react";
import Head from "next/head";
import { Box, Container } from "@mui/material";
import LegalHero from "./LegalHero";
import LegalNavTabs from "./LegalNavTabs";
import LegalContentSection from "./LegalContentSection";
import LegalHelpBanner from "./LegalHelpBanner";
import { privacyPolicyData } from "./legalData";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Head>
        <title>
          10.01 Privacy Policy - Your Privacy Matters | BIXZO
        </title>
        <meta
          name="description"
          content="BIXZO respects your privacy and is committed to protecting the information you share with us when ordering curated snack boxes."
        />
        <meta
          property="og:title"
          content="10.01 Privacy Policy - Your Privacy Matters | BIXZO"
        />
        <meta
          property="og:description"
          content="BIXZO respects your privacy and is committed to protecting the information you share with us."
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
        {/* 1. Hero Header with fixed header offset */}
        <LegalHero
          code={privacyPolicyData.code}
          title={privacyPolicyData.title}
          heroSubtitle={privacyPolicyData.heroSubtitle}
          heroDescription={privacyPolicyData.heroDescription}
          lastUpdated={privacyPolicyData.lastUpdated}
        />

        {/* 2. Main Policy Content Container - Full Width without maxWidth */}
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
          <LegalNavTabs activeId="privacy-policy" />

          {/* Policy Clauses (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalContentSection
            sections={privacyPolicyData.sections}
            policyCode={privacyPolicyData.code}
            policyTitle={privacyPolicyData.title}
          />

          {/* Need Assistance Banner (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalHelpBanner />
        </Container>
      </Box>
    </>
  );
}
