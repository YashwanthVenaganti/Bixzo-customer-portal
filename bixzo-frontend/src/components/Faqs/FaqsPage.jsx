"use client";

import React, { useEffect, useState } from "react";
import Head from "next/head";
import { Box, Container, Typography } from "@mui/material";
import FaqCategoriesNav from "./FaqCategoriesNav";
import FaqAccordionSection from "./FaqAccordionSection";
import FaqHelpBanner from "./FaqHelpBanner";
import { faqCategories } from "./faqsData";
import { seoService, SEO_ENTITY_TYPES } from "@/api";
import usePageSeo from "@/hooks/usePageSeo";

export default function FaqsPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "FAQ",
    "FAQ"
  );

  const [selectedCategory, setSelectedCategory] = useState("mixzo");

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory((prev) => (prev === categoryId ? "" : categoryId));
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
          minHeight: "100vh",
          backgroundColor: "#FDF6F0 !important",
          overflowX: "hidden",
          pt: {
            xs: "100px !important",
            sm: "116px !important",
            md: "136px !important",
          },
          pb: {
            xs: "48px !important",
            sm: "64px !important",
            md: "84px !important",
          },
          boxSizing: "border-box",
        }}
      >
        <Container
          maxWidth="false"
          sx={{
            width: "100% !important",
            px: {
              xs: "16px !important",
              sm: "24px !important",
              md: "36px !important",
            },
            boxSizing: "border-box !important",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              mb: { xs: "28px !important", sm: "36px !important", md: "44px !important" },
            }}
          >
            <Typography
              component="h1"
              sx={{
                fontFamily: "'Cormorant Garamond', Alga, serif !important",
                fontSize: {
                  xs: "28px",
                  sm: "38px",
                  md: "46px",
                  lg: "52px",
                },
                fontWeight: 400,
                color: "#171313",
                lineHeight: "108%",
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                textAlign: "center !important",
                mb: { xs: "12px !important", md: "14px !important" },
              }}
            >
              FIND YOUR ANSWERS.
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: { xs: "13.5px", sm: "14.5px", md: "15.5px" },
                fontWeight: 300,
                color: "#3A3032",
                lineHeight: "155%",
                textAlign: "center !important",
                maxWidth: "470px",
                mx: "auto !important",
              }}
            >
              Everything you need to know about ordering, customizing, delivery,
              payments and your BIXZO experience.
            </Typography>
          </Box>

          <FaqCategoriesNav
            categories={faqCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />

          <FaqAccordionSection
            categories={faqCategories}
            selectedCategory={selectedCategory}
          />

          <Box sx={{ mt: { xs: "40px !important", md: "56px !important" } }}>
            <FaqHelpBanner />
          </Box>
        </Container>
      </Box>
    </>
  );
}