"use client";

import React, { useRef, useState } from "react";
import { Box } from "@mui/material";
import OccasionsHero from "./OccasionsHero";
import Content from "./Content";
import Enquiry from "./Footer";
import { SEO_ENTITY_TYPES } from "@/api";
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
        width: "100% !important",
        minWidth: "100% !important",
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        backgroundImage: 'url("/Frame 606.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <OccasionsHero />

      <Box sx={{ width: "100% !important", flexGrow: 1 }}>
        <Content onConnectClick={scrollToEnquiry} />
      </Box>

      <Box
        id="occasion-enquiry-form"
        ref={enquiryRef}
        sx={{
          width: "100% !important",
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