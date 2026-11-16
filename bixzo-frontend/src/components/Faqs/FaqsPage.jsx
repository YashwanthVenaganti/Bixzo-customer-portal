"use client";

import React, { useState } from "react";
import Head from "next/head";
import { Box, Container } from "@mui/material";
import FaqHero from "./FaqHero";
import FaqCategoriesNav from "./FaqCategoriesNav";
import FaqAccordionSection from "./FaqAccordionSection";
import FaqHelpBanner from "./FaqHelpBanner";
import { faqCategories } from "./faqsData";

export default function FaqsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleClearSearch = () => {
    setSearchTerm("");
  };

  return (
    <>
      <Head>
        <title>FAQ&apos;s - Ordering, Customization &amp; Delivery | BIXZO</title>
        <meta
          name="description"
          content="Find answers to common questions about ordering, customization, delivery, lead times, minimum order quantities and payments for BIXZO snack boxes."
        />
        <meta
          property="og:title"
          content="FAQ's - Ordering, Customization & Delivery | BIXZO"
        />
        <meta
          property="og:description"
          content="Everything you need to know about BIXZO Boxes, MIXZO custom boxes, delivery lead times and corporate event catering."
        />
      </Head>

      <Box
        component="main"
        sx={{
          width: "100%",
          backgroundColor: "#FAF9F5",
          overflowX: "hidden",
        }}
      >
        {/* 1. Hero Section with Integrated Search */}
        <FaqHero
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {/* 2. Main Content Container */}
        <Container
          maxWidth={false}
          sx={{
            py: { xs: "32px !important", sm: "48px !important", md: "64px !important" },
            px: { xs: "16px !important", sm: "24px !important", md: "36px !important", lg: "48px !important" },
            width: "100% !important",
            boxSizing: "border-box !important",
          }}
        >
          {/* Quick Categories Navigation (Shown when not filtering search) */}
          {!searchTerm && (
            <FaqCategoriesNav categories={faqCategories} />
          )}

          {/* Accordion List with Numbered Categories */}
          <FaqAccordionSection
            categories={faqCategories}
            searchTerm={searchTerm}
            onClearSearch={handleClearSearch}
          />

          {/* Still Have Questions? Banner */}
          <FaqHelpBanner />
        </Container>
      </Box>
    </>
  );
}
