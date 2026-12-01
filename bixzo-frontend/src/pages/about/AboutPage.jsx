"use client";

import React, { useEffect } from "react";
import Head from "next/head";
import { Box } from "@mui/material";


import AboutHero from "./AboutHero";
import BixzoDifference from "./Section2";
import AboutVideoHero from "./Section3";
import AboutFooter from "./Section4";
import { seoService, SEO_ENTITY_TYPES } from "@/api";

export default function AboutPage() {
  useEffect(() => {
    const controller = new AbortController();
    seoService
      .getPublicSeoByTitle(SEO_ENTITY_TYPES.PAGE, "About Us", {
        signal: controller.signal,
      })
      .catch((err) => {
        if (err?.name !== "CanceledError" && err?.code !== "ERR_CANCELED") {
          console.warn(
            "Failed to fetch About Us SEO:",
            err?.response?.data?.message || err?.message
          );
        }
      });

    return () => controller.abort();
  }, []);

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
