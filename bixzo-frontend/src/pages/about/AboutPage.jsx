"use client";

import React from "react";
import Head from "next/head";
import { Box } from "@mui/material";


import AboutHero from "./AboutHero";
import BixzoDifference from "./Section2";
import AboutVideoHero from "./Section3";
import AboutFooter from "./Section4";

export default function AboutPage() {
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
