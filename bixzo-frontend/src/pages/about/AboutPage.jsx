"use client";

import React, { useEffect } from "react";
import Head from "next/head";
import { Box } from "@mui/material";


import AboutHero from "./AboutHero";
import BixzoDifference from "./Section2";
import AboutVideoHero from "./Section3";
import AboutFooter from "./Section4";
import { seoService, SEO_ENTITY_TYPES } from "@/api";
import usePageSeo from "@/hooks/usePageSeo";

export default function AboutPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "About Us",
    "About Us"
  );

  return (
    <>
      

      <Box
        component="main"
        sx={{
          width: "100%",
          backgroundColor: "#FFFFFF",
          overflowX: "hidden",
        }}
      >
       
        <AboutHero />

       
        <BixzoDifference />
        <AboutVideoHero />
        <AboutFooter />

        
      </Box>
    </>
  );
}
