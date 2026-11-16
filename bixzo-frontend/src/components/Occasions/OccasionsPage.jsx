"use client";

import React, { useState, useMemo } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Stack,
  Chip,
  Breadcrumbs,
  TextField,
  InputAdornment,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";

import {
  occasionsHeaderData,
  occasionsList,
} from "./occasionsData";
import OccasionFeaturesSection from "./OccasionFeaturesSection";
import OccasionBulkCta from "./OccasionBulkCta";
import OccasionFaqSection from "./OccasionFaqSection";

const occasionFeatures = [
  {
    icon: "🎯",
    title: "Occasion-Specific Menus",
    description:
      "Every box is curated specifically for the energy and setting of the gathering — from quiet boardroom snacking to vibrant festive hampers.",
  },
  {
    icon: "🎨",
    title: "Complimentary Custom Sleeves",
    description:
      "Add your company logo, personal greeting, photo, or wedding motif with bespoke foil-stamped sleeves on bulk orders.",
  },
  {
    icon: "🚚",
    title: "Multi-Location Dispatch",
    description:
      "Direct venue delivery to hotel ballrooms, conference auditoriums, office desks, and individual employee homes across Hyderabad and Chennai.",
  },
  {
    icon: "🛡️",
    title: "Hygienic & Spill-Proof",
    description:
      "Individually sealed bento trays that eliminate clumsy buffet queues, messy cleanup, and communal food handling.",
  },
];

const generalOccasionsFaqs = [
  {
    question: "Can we mix and match snacks across different occasions?",
    answer:
      "Yes! You can explore our MIXZO 'Build Your Own Box' builder to hand-select any snacks, desserts, and beverages to create your unique custom box.",
  },
  {
    question: "What is the lead time for large events (100+ boxes)?",
    answer:
      "We recommend placing orders 48 to 72 hours in advance for large gatherings. Same-day express dispatch is available for select curations in Hyderabad and Chennai.",
  },
  {
    question: "Are custom branded sleeves and greeting cards included?",
    answer:
      "Yes! For orders of 15 boxes or more, we offer custom-printed logo sleeves and personalized greeting cards at no extra cost.",
  },
  {
    question: "Can we get GST invoices for corporate reimbursements?",
    answer:
      "Yes, all orders include full B2B GST tax invoices with your corporate GSTIN and company billing details.",
  },
];

export default function OccasionsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filterTags = [
    "All",
    "Corporate & Workplace",
    "Celebrations & Parties",
    "Gifting & Heritage",
  ];

  const filteredOccasions = useMemo(() => {
    let list = [...occasionsList];

    if (activeFilter !== "All") {
      list = list.filter((occ) => occ.category === activeFilter);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter(
        (occ) =>
          occ.title.toLowerCase().includes(term) ||
          occ.subtitle.toLowerCase().includes(term) ||
          occ.description.toLowerCase().includes(term)
      );
    }

    return list;
  }, [activeFilter, searchTerm]);

  return (
    <>
      <Head>
        <title>Occasions | Made for Every Moment - BIXZO Boxes</title>
        <meta
          name="description"
          content="Explore Bixzo's curated snack boxes for every occasion: Office Meetings, Corporate Events, Birthday Celebrations, Kids Parties, Festivals, Return Gifts, and Gifting."
        />
      </Head>

      <Box sx={{ width: "100%", backgroundColor: "#FFFFFF" }}>
        {/* HERO SECTION */}
        <Box
          sx={{
            width: "100% !important",
            mt: { xs: "70px !important", sm: "80px !important", md: "100px !important", lg: "100px !important" },
            pt: { xs: "32px !important", sm: "44px !important", md: "56px !important", lg: "64px !important" },
            pb: { xs: "40px !important", sm: "52px !important", md: "68px !important", lg: "76px !important" },
            px: { xs: "16px !important", sm: "24px !important", md: "36px !important", lg: "48px !important" },
            m: { xs: "0px !important", sm: "0px !important", md: "0px !important", lg: "0px !important" },
            backgroundImage:
              "linear-gradient(135deg, #350006 0%, #550011 50%, #2A0005 100%)",
            color: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
            boxSizing: "border-box !important",
            textAlign: "center !important",
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "center !important",
            justifyContent: "center !important",
          }}
        >
          {/* Decorative Background Orbs */}
          <Box
            sx={{
              position: "absolute",
              top: "-50px",
              right: "5%",
              width: { xs: "220px", md: "380px" },
              height: { xs: "220px", md: "380px" },
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(209, 150, 15, 0.22) 0%, transparent 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }}
          />

          <Container
            maxWidth={false}
            sx={{
              position: "relative",
              zIndex: 1,
              width: "100% !important",
              px: { xs: "0px !important", sm: "16px !important", md: "24px !important", lg: "32px !important" },
              m: "0 auto !important",
              boxSizing: "border-box !important",
              display: "flex !important",
              flexDirection: "column !important",
              alignItems: "center !important",
              textAlign: "center !important",
            }}
          >
            {/* Breadcrumbs - Centered */}
            <Breadcrumbs
              separator={
                <NavigateNextIcon
                  fontSize="small"
                  sx={{ color: "rgba(255, 255, 255, 0.55)" }}
                />
              }
              sx={{
                mb: { xs: "12px !important", sm: "16px !important" },
                p: "0px !important",
                m: { xs: "0 auto 12px auto !important", sm: "0 auto 16px auto !important" },
                display: "flex !important",
                justifyContent: "center !important",
                "& .MuiBreadcrumbs-ol": {
                  justifyContent: "center !important",
                },
              }}
            >
              <Link
                href="/"
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontFamily: "Delight, sans-serif",
                }}
              >
                Home
              </Link>
              <Typography
                sx={{
                  color: "#FCD878",
                  fontSize: "13px",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 600,
                }}
              >
                Occasions
              </Typography>
            </Breadcrumbs>

            {/* Badge - Centered */}
            <Chip
              icon={<AutoAwesomeIcon sx={{ fontSize: "15px !important", color: "#350006" }} />}
              label={occasionsHeaderData.badge}
              sx={{
                backgroundColor: "#FCD878",
                color: "#350006",
                fontWeight: 700,
                fontSize: "11px",
                fontFamily: "Delight, sans-serif",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                mb: { xs: "12px !important", sm: "16px !important" },
                p: "4px 8px !important",
                m: { xs: "0 auto 12px auto !important", sm: "0 auto 16px auto !important" },
                display: "inline-flex !important",
              }}
            />

            {/* Title - Centered & Full Width (No maxWidth) */}
            <Typography
              variant="h1"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "28px !important", sm: "38px !important", md: "48px !important", lg: "60px !important" },
                fontWeight: 400,
                lineHeight: { xs: 1.2, sm: 1.15, md: 1.1 },
                color: "#FFFFFF",
                textAlign: "center !important",
                mb: { xs: "10px !important", sm: "14px !important" },
                m: { xs: "0 auto 10px auto !important", sm: "0 auto 14px auto !important" },
                p: "0px !important",
                width: "100% !important",
                wordBreak: "break-word",
              }}
            >
              {occasionsHeaderData.title}
            </Typography>

            {/* Subtitle - Centered & Full Width (No maxWidth) */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "15px !important", sm: "18px !important", md: "20px !important", lg: "22px !important" },
                fontWeight: 500,
                color: "#FCD878",
                textAlign: "center !important",
                mb: { xs: "12px !important", sm: "16px !important" },
                m: { xs: "0 auto 12px auto !important", sm: "0 auto 16px auto !important" },
                p: "0px !important",
                width: "100% !important",
                lineHeight: 1.4,
              }}
            >
              {occasionsHeaderData.subtitle}
            </Typography>

            {/* Description - Centered & Full Width (No maxWidth) */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13px !important", sm: "14px !important", md: "15px !important" },
                color: "rgba(255, 255, 255, 0.85)",
                textAlign: "center !important",
                lineHeight: 1.6,
                mb: { xs: "20px !important", sm: "24px !important", md: "28px !important" },
                m: { xs: "0 auto 20px auto !important", sm: "0 auto 24px auto !important", md: "0 auto 28px auto !important" },
                p: "0px !important",
                width: "100% !important",
              }}
            >
              {occasionsHeaderData.description}
            </Typography>

            {/* CTA Buttons - Centered */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                gap: { xs: "12px !important", sm: "16px !important" },
                m: "0 auto !important",
                p: "0px !important",
                width: { xs: "100%", sm: "auto" },
                justifyContent: "center !important",
                alignItems: "center !important",
              }}
            >
              <Button
                component={Link}
                href={occasionsHeaderData.ctaHref}
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: "#D1960F",
                  color: "#350006",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  fontSize: { xs: "13px !important", sm: "14px !important" },
                  px: { xs: "20px !important", sm: "28px !important", md: "32px !important" },
                  py: { xs: "10px !important", sm: "12px !important" },
                  m: "0px !important",
                  borderRadius: "8px",
                  textTransform: "none",
                  boxShadow: "0 4px 14px rgba(209, 150, 15, 0.4)",
                  width: { xs: "100%", sm: "auto" },
                  "&:hover": {
                    backgroundColor: "#FCD878",
                  },
                }}
              >
                {occasionsHeaderData.ctaText}
              </Button>

              <Button
                component={Link}
                href="/mixzo"
                variant="outlined"
                startIcon={<LayersOutlinedIcon />}
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255, 255, 255, 0.6)",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 600,
                  fontSize: { xs: "13px !important", sm: "14px !important" },
                  px: { xs: "18px !important", sm: "24px !important", md: "28px !important" },
                  py: { xs: "10px !important", sm: "12px !important" },
                  m: "0px !important",
                  borderRadius: "8px",
                  textTransform: "none",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  width: { xs: "100%", sm: "auto" },
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    backgroundColor: "rgba(255, 255, 255, 0.18)",
                  },
                }}
              >
                Build Your Own Box (MIXZO)
              </Button>
            </Stack>
          </Container>
        </Box>

        {/* OCCASIONS GRID SECTION - Full Width (No maxWidth) */}
        <Container
          maxWidth={false}
          sx={{
            py: { xs: "28px !important", sm: "40px !important", md: "54px !important", lg: "68px !important" },
            px: { xs: "16px !important", sm: "24px !important", md: "32px !important", lg: "40px !important" },
            m: "0 auto !important",
            width: "100% !important",
            boxSizing: "border-box !important",
          }}
        >
          {/* Filter Bar */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              borderRadius: { xs: "12px", sm: "14px" },
              p: { xs: "14px !important", sm: "18px !important", md: "22px !important", lg: "24px !important" },
              m: { xs: "0 0 20px 0 !important", sm: "0 0 26px 0 !important", md: "0 0 32px 0 !important", lg: "0 0 36px 0 !important" },
              boxShadow: "0 2px 12px rgba(53, 0, 6, 0.06)",
              border: "1px solid #F0D6D9",
              width: "100% !important",
              boxSizing: "border-box !important",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
              sx={{
                mb: { xs: "12px !important", sm: "16px !important" },
                m: { xs: "0 0 12px 0 !important", sm: "0 0 16px 0 !important" },
                p: "0px !important",
                gap: { xs: "10px !important", sm: "16px !important" },
              }}
            >
              <TextField
                size="small"
                placeholder="Search occasions (e.g., Office, Birthday, Return Gifts)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  flex: { sm: 1 },
                  width: { xs: "100%", sm: "auto" },
                  m: "0px !important",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontFamily: "Delight, sans-serif",
                    fontSize: "13px",
                    backgroundColor: "#FAFAF8",
                    "& fieldset": { borderColor: "#E6B3B8" },
                    "&:hover fieldset": { borderColor: "#550011" },
                    "&.Mui-focused fieldset": { borderColor: "#550011" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "#777", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px !important", sm: "13px !important" },
                  color: "#666",
                  whiteSpace: { xs: "normal", sm: "nowrap" },
                  m: "0px !important",
                  p: "0px !important",
                }}
              >
                Showing <strong>{filteredOccasions.length}</strong> occasions
              </Typography>
            </Stack>

            {/* Filter Tags */}
            <Stack
              direction="row"
              spacing={1}
              sx={{
                flexWrap: "wrap",
                gap: { xs: "6px !important", sm: "8px !important" },
                pt: { xs: "10px !important", sm: "12px !important" },
                pb: "0px !important",
                m: "0px !important",
                borderTop: "1px dashed #F0D6D9",
                alignItems: "center",
              }}
            >
              <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mr: { xs: "4px !important", sm: "8px !important" }, m: "0px !important", p: "0px !important" }}>
                <FilterListIcon sx={{ fontSize: 16, color: "#550011" }} />
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "11px !important", sm: "12px !important" },
                    fontWeight: 600,
                    color: "#550011",
                    m: "0px !important",
                    p: "0px !important",
                  }}
                >
                  Category:
                </Typography>
              </Stack>

              {filterTags.map((tag) => {
                const isActive = activeFilter === tag;
                return (
                  <Chip
                    key={tag}
                    label={tag}
                    clickable
                    onClick={() => setActiveFilter(tag)}
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: { xs: "11px !important", sm: "12px !important" },
                      fontWeight: isActive ? 600 : 400,
                      backgroundColor: isActive ? "#550011" : "#FAFAF8",
                      color: isActive ? "#FFFFFF" : "#350006",
                      border: "1px solid",
                      borderColor: isActive ? "#550011" : "#E6B3B8",
                      m: "2px !important",
                      p: { xs: "2px 4px !important", sm: "4px 6px !important" },
                      "&:hover": {
                        backgroundColor: isActive ? "#350006" : "#F5E9EA",
                      },
                    }}
                  />
                );
              })}
            </Stack>
          </Box>

          {/* Cards Grid - Full Width without maxWidth */}
          <Grid
            container
            spacing={{ xs: 2, sm: 2.5, md: 3, lg: 3.5 }}
            sx={{
              width: "100% !important",
              m: "0 auto !important",
              p: { xs: "0px !important", sm: "0px !important", md: "0px !important", lg: "0px !important" },
              boxSizing: "border-box !important",
            }}
          >
            {filteredOccasions.map((occ) => (
              <Grid
                key={occ.id}
                size={{ xs: 12, sm: 6, md: 4, lg: 4 }}
                sx={{
                  width: "100% !important",
                  p: { xs: "6px !important", sm: "8px !important", md: "10px !important", lg: "12px !important" },
                  m: { xs: "0 0 12px 0 !important", sm: "0 0 16px 0 !important", md: "0 0 20px 0 !important", lg: "0 0 24px 0 !important" },
                  boxSizing: "border-box !important",
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#FFFFFF !important",
                    borderRadius: { xs: "14px !important", sm: "16px !important", md: "18px !important" },
                    border: "1px solid #F0D6D9 !important",
                    overflow: "hidden !important",
                    display: "flex !important",
                    flexDirection: "column !important",
                    height: "100% !important",
                    width: "100% !important",
                    p: { xs: "0px !important", sm: "0px !important", md: "0px !important", lg: "0px !important" },
                    m: { xs: "0px !important", sm: "0px !important", md: "0px !important", lg: "0px !important" },
                    boxSizing: "border-box !important",
                    boxShadow: "0 4px 18px rgba(53, 0, 6, 0.05) !important",
                    transition: "all 0.3s ease !important",
                    "&:hover": {
                      transform: "translateY(-6px) !important",
                      boxShadow: "0 14px 32px rgba(53, 0, 6, 0.14) !important",
                      borderColor: "#D1960F !important",
                    },
                  }}
                >
                  {/* Top Image - Full Width */}
                  <Box
                    sx={{
                      position: "relative !important",
                      width: "100% !important",
                      height: { xs: "200px !important", sm: "230px !important", md: "260px !important", lg: "280px !important" },
                      backgroundColor: "#F9F9F7 !important",
                      overflow: "hidden !important",
                      p: "0px !important",
                      m: "0px !important",
                      boxSizing: "border-box !important",
                    }}
                  >
                    <Image
                      src={occ.image}
                      alt={occ.title}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 50vw, 50vw"
                      style={{
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.06)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1.0)";
                      }}
                    />

                    {/* Badge */}
                    <Box
                      sx={{
                        position: "absolute !important",
                        top: { xs: "8px !important", sm: "12px !important" },
                        left: { xs: "8px !important", sm: "12px !important" },
                        backgroundColor: "#550011 !important",
                        color: "#FCD878 !important",
                        fontFamily: "Delight, sans-serif !important",
                        fontSize: { xs: "10px !important", sm: "11px !important" },
                        fontWeight: "700 !important",
                        px: { xs: "10px !important", sm: "12px !important" },
                        py: { xs: "3px !important", sm: "4px !important" },
                        m: "0px !important",
                        borderRadius: "4px !important",
                        letterSpacing: "0.05em !important",
                        textTransform: "uppercase !important",
                      }}
                    >
                      {occ.badge}
                    </Box>

                    {/* Starting price */}
                    <Box
                      sx={{
                        position: "absolute !important",
                        bottom: { xs: "8px !important", sm: "12px !important" },
                        right: { xs: "8px !important", sm: "12px !important" },
                        backgroundColor: "rgba(255, 255, 255, 0.94) !important",
                        color: "#350006 !important",
                        fontFamily: "Delight, sans-serif !important",
                        fontSize: { xs: "10px !important", sm: "11px !important" },
                        fontWeight: "700 !important",
                        px: { xs: "10px !important", sm: "12px !important" },
                        py: { xs: "3px !important", sm: "4px !important" },
                        m: "0px !important",
                        borderRadius: "4px !important",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15) !important",
                      }}
                    >
                      From {occ.startingAt}
                    </Box>
                  </Box>

                  {/* Content - Full Width */}
                  <Box
                    sx={{
                      p: { xs: "16px !important", sm: "20px !important", md: "24px !important", lg: "28px !important" },
                      m: { xs: "0px !important", sm: "0px !important", md: "0px !important", lg: "0px !important" },
                      display: "flex !important",
                      flexDirection: "column !important",
                      flexGrow: "1 !important",
                      boxSizing: "border-box !important",
                      width: "100% !important",
                    }}
                  >
                    {/* Category */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: { xs: "10.5px !important", sm: "11px !important" },
                        fontWeight: 700,
                        color: "#7A1626",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        mb: { xs: "6px !important", sm: "8px !important" },
                        m: { xs: "0 0 6px 0 !important", sm: "0 0 8px 0 !important" },
                        p: "0px !important",
                      }}
                    >
                      {occ.category}
                    </Typography>

                    {/* Title */}
                    <Typography
                      variant="h2"
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: { xs: "20px !important", sm: "22px !important", md: "24px !important" },
                        fontWeight: 400,
                        color: "#350006",
                        mb: { xs: "6px !important", sm: "8px !important" },
                        m: { xs: "0 0 6px 0 !important", sm: "0 0 8px 0 !important" },
                        p: "0px !important",
                        lineHeight: 1.25,
                      }}
                    >
                      {occ.title}
                    </Typography>

                    {/* Subtitle (Exact User Value) */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: { xs: "13px !important", sm: "14px !important" },
                        fontWeight: 600,
                        color: "#D1960F",
                        mb: { xs: "10px !important", sm: "12px !important", md: "14px !important" },
                        m: { xs: "0 0 10px 0 !important", sm: "0 0 12px 0 !important", md: "0 0 14px 0 !important" },
                        p: "0px !important",
                        lineHeight: 1.4,
                      }}
                    >
                      {occ.subtitle}
                    </Typography>

                    {/* Description preview */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: { xs: "12.5px !important", sm: "13px !important" },
                        color: "#666",
                        lineHeight: 1.6,
                        mb: { xs: "14px !important", sm: "18px !important", md: "20px !important" },
                        m: { xs: "0 0 14px 0 !important", sm: "0 0 18px 0 !important", md: "0 0 20px 0 !important" },
                        p: "0px !important",
                        flexGrow: "1 !important",
                      }}
                    >
                      {occ.description}
                    </Typography>

                    {/* Box count indicator */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: { xs: "11px !important", sm: "11px !important" },
                        color: "#888",
                        mb: { xs: "14px !important", sm: "16px !important" },
                        m: { xs: "0 0 14px 0 !important", sm: "0 0 16px 0 !important" },
                        p: "0px !important",
                        fontStyle: "italic",
                      }}
                    >
                      Includes {occ.boxCount}
                    </Typography>

                    {/* CTA Button (Exact User Value) */}
                    <Button
                      component={Link}
                      href={`/occasions/${occ.slug}`}
                      variant="contained"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        backgroundColor: "#550011",
                        color: "#FFFFFF",
                        fontFamily: "Delight, sans-serif",
                        fontWeight: 700,
                        fontSize: { xs: "12.5px !important", sm: "13px !important" },
                        py: { xs: "9px !important", sm: "11px !important" },
                        px: { xs: "16px !important", sm: "20px !important" },
                        m: "0px !important",
                        mt: "auto !important",
                        width: "100% !important",
                        borderRadius: "8px",
                        textTransform: "none",
                        transition: "all 0.25s ease",
                        boxSizing: "border-box !important",
                        "&:hover": {
                          backgroundColor: "#350006",
                          transform: "translateX(2px)",
                        },
                      }}
                    >
                      {occ.cta} →
                    </Button>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Why Bixzo For Events & Occasions */}
        <OccasionFeaturesSection
          title="The Bixzo Occasion Advantage"
          subtitle="No messy buffets, no packaging clutter. Just individually sealed, chef-curated snack boxes crafted for memorable hospitality."
          features={occasionFeatures}
        />

        {/* Bulk Enquiry Callout */}
        <OccasionBulkCta
          title="Planning a Large Gathering or Need Custom Branding?"
          description="Speak with our dedicated Event Concierge for volume discounts, customized menus, complimentary company logo sleeves, and scheduled venue dispatch."
          primaryBtnText="Submit Event Enquiry"
          primaryBtnHref="/enquiry"
          secondaryBtnText="Build Custom Box (MIXZO)"
          secondaryBtnHref="/mixzo"
        />

        {/* General Occasions FAQs */}
        <OccasionFaqSection
          title="Occasion Snack Catering - FAQs"
          subtitle="Common questions about ordering lead times, dietary labeling, and corporate invoicing."
          faqs={generalOccasionsFaqs}
        />
      </Box>
    </>
  );
}
