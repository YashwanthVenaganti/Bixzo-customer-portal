"use client";

import React from "react";
import { Box } from "@mui/material";
import OccasionsHero from "./OccasionsHero";
import Content from "./Content";
import Enquiry from "./Footer";

export default function OccasionsPage() {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundImage: 'url("/Frame 606.png")', // Replace with your image path in /public
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <OccasionsHero />

      <Box sx={{ flexGrow: 1 }}>
        <Content />
      </Box>

      <Enquiry />
    </Box>
  );
}