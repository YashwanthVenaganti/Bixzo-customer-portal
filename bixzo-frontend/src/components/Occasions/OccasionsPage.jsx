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
            width: "100%",
            mt: { xs: "70px !important", md: "100px !important" },
            pt: { xs: "36px !important", sm: "48px !important", md: "64px !important" },
            pb: { xs: "44px !important", sm: "60px !important", md: "76px !important" },
            backgroundImage:
              "linear-gradient(135deg, #350006 0%, #550011 50%, #2A0005 100%)",
            color: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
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
            maxWidth="lg"
            sx={{
              position: "relative",
              zIndex: 1,
              px: { xs: "16px !important", sm: "24px !important", md: "32px !important" },
            }}
          >
            {/* Breadcrumbs */}
            <Breadcrumbs
              separator={
                <NavigateNextIcon
                  fontSize="small"
                  sx={{ color: "rgba(255, 255, 255, 0.55)" }}
                />
              }
              sx={{ mb: "16px !important" }}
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

            {/* Badge */}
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
                mb: "16px !important",
              }}
            />

            {/* Title */}
            <Typography
              variant="h1"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "34px", sm: "46px", md: "60px" },
                fontWeight: 400,
                lineHeight: 1.1,
                color: "#FFFFFF",
                mb: "14px !important",
              }}
            >
              {occasionsHeaderData.title}
            </Typography>

            {/* Subtitle */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "16px", sm: "20px", md: "22px" },
                fontWeight: 500,
                color: "#FCD878",
                mb: "16px !important",
                maxWidth: "760px",
                lineHeight: 1.4,
              }}
            >
              {occasionsHeaderData.subtitle}
            </Typography>

            {/* Description */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13.5px", sm: "15px" },
                color: "rgba(255, 255, 255, 0.85)",
                maxWidth: "720px",
                lineHeight: 1.6,
                mb: "28px !important",
              }}
            >
              {occasionsHeaderData.description}
            </Typography>

            {/* CTA Buttons */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ gap: { xs: "12px !important", sm: "16px !important" } }}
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
                  fontSize: { xs: "13px", sm: "14px" },
                  px: 3.5,
                  py: 1.3,
                  borderRadius: "8px",
                  textTransform: "none",
                  boxShadow: "0 4px 14px rgba(209, 150, 15, 0.4)",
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
                  fontSize: { xs: "13px", sm: "14px" },
                  px: 3,
                  py: 1.3,
                  borderRadius: "8px",
                  textTransform: "none",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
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

        {/* OCCASIONS GRID SECTION */}
        <Container
          maxWidth="lg"
          sx={{
            py: { xs: "36px !important", sm: "52px !important", md: "68px !important" },
            px: { xs: "16px !important", sm: "24px !important", md: "32px !important" },
          }}
        >
          {/* Filter Bar */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              p: { xs: "16px !important", sm: "20px !important", md: "24px !important" },
              mb: { xs: "28px !important", md: "36px !important" },
              boxShadow: "0 2px 12px rgba(53, 0, 6, 0.06)",
              border: "1px solid #F0D6D9",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
              sx={{ mb: 2 }}
            >
              <TextField
                size="small"
                placeholder="Search occasions (e.g., Office, Birthday, Return Gifts)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  flex: { sm: 1 },
                  maxWidth: { sm: "400px" },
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
                  fontSize: "13px",
                  color: "#666",
                  whiteSpace: "nowrap",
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
                gap: 1,
                pt: 1,
                borderTop: "1px dashed #F0D6D9",
                alignItems: "center",
              }}
            >
              <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mr: 1 }}>
                <FilterListIcon sx={{ fontSize: 16, color: "#550011" }} />
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#550011",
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
                      fontSize: "12px",
                      fontWeight: isActive ? 600 : 400,
                      backgroundColor: isActive ? "#550011" : "#FAFAF8",
                      color: isActive ? "#FFFFFF" : "#350006",
                      border: "1px solid",
                      borderColor: isActive ? "#550011" : "#E6B3B8",
                      "&:hover": {
                        backgroundColor: isActive ? "#350006" : "#F5E9EA",
                      },
                    }}
                  />
                );
              })}
            </Stack>
          </Box>

          {/* Cards Grid */}
          <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
            {filteredOccasions.map((occ) => (
              <Grid size={{ xs: 12, md: 6 }} key={occ.id}>
                <Box
                  sx={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "18px",
                    border: "1px solid #F0D6D9",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    boxShadow: "0 4px 18px rgba(53, 0, 6, 0.05)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 14px 32px rgba(53, 0, 6, 0.14)",
                      borderColor: "#D1960F",
                    },
                  }}
                >
                  {/* Top Image */}
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      height: "230px",
                      backgroundColor: "#F9F9F7",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={occ.image}
                      alt={occ.title}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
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
                        position: "absolute",
                        top: 12,
                        left: 12,
                        backgroundColor: "#550011",
                        color: "#FCD878",
                        fontFamily: "Delight, sans-serif",
                        fontSize: "11px",
                        fontWeight: 700,
                        px: 1.3,
                        py: 0.4,
                        borderRadius: "4px",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                      }}
                    >
                      {occ.badge}
                    </Box>

                    {/* Starting price */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 12,
                        right: 12,
                        backgroundColor: "rgba(255, 255, 255, 0.94)",
                        color: "#350006",
                        fontFamily: "Delight, sans-serif",
                        fontSize: "11px",
                        fontWeight: 700,
                        px: 1.3,
                        py: 0.4,
                        borderRadius: "4px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                      }}
                    >
                      From {occ.startingAt}
                    </Box>
                  </Box>

                  {/* Content */}
                  <Box
                    sx={{
                      p: { xs: "20px !important", sm: "24px !important", md: "28px !important" },
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                    }}
                  >
                    {/* Category */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#7A1626",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        mb: 0.8,
                      }}
                    >
                      {occ.category}
                    </Typography>

                    {/* Title */}
                    <Typography
                      variant="h2"
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: { xs: "22px", sm: "24px" },
                        fontWeight: 400,
                        color: "#350006",
                        mb: 0.8,
                        lineHeight: 1.25,
                      }}
                    >
                      {occ.title}
                    </Typography>

                    {/* Subtitle (Exact User Value) */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#D1960F",
                        mb: 1.5,
                        lineHeight: 1.4,
                      }}
                    >
                      {occ.subtitle}
                    </Typography>

                    {/* Description preview */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "13px",
                        color: "#666",
                        lineHeight: 1.6,
                        mb: 2.5,
                        flexGrow: 1,
                      }}
                    >
                      {occ.description}
                    </Typography>

                    {/* Box count indicator */}
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "11px",
                        color: "#888",
                        mb: 2,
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
                        fontSize: "13px",
                        py: 1.1,
                        borderRadius: "8px",
                        textTransform: "none",
                        transition: "all 0.25s ease",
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
