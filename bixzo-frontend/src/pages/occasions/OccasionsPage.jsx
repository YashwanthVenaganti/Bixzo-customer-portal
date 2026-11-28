// OccasionsPage.jsx
"use client";

import React, { useRef } from "react";
import { Box } from "@mui/material";
import OccasionsHero from "./OccasionsHero";
import Content from "./Content";
import Enquiry from "./Footer";

export default function OccasionsPage() {
  const enquiryRef = useRef(null);

  const scrollToEnquiry = () => {
    if (enquiryRef.current) {
      enquiryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
        <Content onConnectClick={scrollToEnquiry} />
      </Box>

      <Box
        id="occasion-enquiry-form"
        ref={enquiryRef}
        sx={{
          scrollMarginTop: { xs: "72px", md: "90px" },
        }}
      >
        <Enquiry />
      </Box>
    </Box>
  );
}