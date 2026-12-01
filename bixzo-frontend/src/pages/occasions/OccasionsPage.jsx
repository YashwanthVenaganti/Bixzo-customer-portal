"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import OccasionsHero from "./OccasionsHero";
import Content from "./Content";
import Enquiry from "./Footer";
import { seoService, SEO_ENTITY_TYPES } from "@/api";
import usePageSeo from "@/hooks/usePageSeo";

export default function OccasionsPage() {
  const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Occasions",
    "Occasions"
  );

  const enquiryRef = useRef(null);
  const [selectedOccasion, setSelectedOccasion] = useState("Office Meetings");

  const scrollToEnquiry = (occasionType) => {
    if (occasionType) {
      setSelectedOccasion(occasionType);
    }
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
        backgroundImage: 'url("/Frame 606.png")',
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
        <Enquiry
          occasionType={selectedOccasion}
          onOccasionChange={setSelectedOccasion}
        />
      </Box>
    </Box>
  );
}