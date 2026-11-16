"use client";

import React from "react";
import Head from "next/head";
import { Box } from "@mui/material";
import AboutHero from "./AboutHero";
import BixzoDifferenceSection from "./BixzoDifferenceSection";
import PackagingPresentationSection from "./PackagingPresentationSection";
import AboutFinalCta from "./AboutFinalCta";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us - Thoughtfully Packed. Made to Delight | BIXZO</title>
        <meta
          name="description"
          content="BIXZO brings together good food, thoughtful curation and beautiful presentation to create boxes made for every occasion."
        />
        <meta
          property="og:title"
          content="About Us - Thoughtfully Packed. Made to Delight | BIXZO"
        />
        <meta
          property="og:description"
          content="Discover the BIXZO difference: curated with care, made for every occasion, easy to customize with MIXZO, and packed to impress."
        />
      </Head>

      <Box
        component="main"
        sx={{
          width: "100%",
          backgroundColor: "#FFFFFF",
          overflowX: "hidden",
        }}
      >
        {/* 1. Hero Section */}
        <AboutHero />

        {/* 2. The BIXZO Difference Section (Premium Icons) */}
        <BixzoDifferenceSection />

        {/* 3. Packaging & Presentation Section (With Video of Box Opening) */}
        <PackagingPresentationSection />

        {/* 4. Final CTA Section */}
        <AboutFinalCta />
      </Box>
    </>
  );
}
