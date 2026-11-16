"use client";

import React from "react";
import Head from "next/head";
import { Box, Container } from "@mui/material";
import LegalHero from "./LegalHero";
import LegalNavTabs from "./LegalNavTabs";
import LegalContentSection from "./LegalContentSection";
import LegalHelpBanner from "./LegalHelpBanner";
import { termsData } from "./legalData";

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>
          10.02 Terms & Conditions - Using BIXZO | BIXZO
        </title>
        <meta
          name="description"
          content="Review the terms and conditions for ordering BIXZO curated snack boxes and MIXZO custom boxes."
        />
        <meta
          property="og:title"
          content="10.02 Terms & Conditions - Using BIXZO | BIXZO"
        />
        <meta
          property="og:description"
          content="By accessing or using the BIXZO website, you agree to these Terms & Conditions."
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
          code={termsData.code}
          title={termsData.title}
          heroSubtitle={termsData.heroSubtitle}
          heroDescription={termsData.heroDescription}
          lastUpdated={termsData.lastUpdated}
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
          <LegalNavTabs activeId="terms-and-conditions" />

          {/* Terms Clauses (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalContentSection
            sections={termsData.sections}
            policyCode={termsData.code}
            policyTitle={termsData.title}
          />

          {/* Assistance Banner (Grid size={{ xs: 12, md: 6 }}) */}
          <LegalHelpBanner />
        </Container>
      </Box>
    </>
  );
}
