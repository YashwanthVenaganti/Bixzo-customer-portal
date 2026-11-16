"use client";

import React from "react";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Breadcrumbs,
  Chip,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function OccasionHero({
  title,
  subtitle,
  description,
  breadcrumbs = [],
  highlightPills = [],
  bgGradient,
  onScrollToBoxes,
}) {
  return (
    <Box
      sx={{
        width: "100%",
        mt: {
          xs: "70px !important",
          md: "100px !important",
        },
        pt: {
          xs: "36px !important",
          sm: "48px !important",
          md: "64px !important",
        },
        pb: {
          xs: "40px !important",
          sm: "56px !important",
          md: "72px !important",
        },
        background:
          bgGradient ||
          "linear-gradient(135deg, #2A0005 0%, #350006 40%, #550011 100%)",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-50%",
          right: "-10%",
          width: "550px",
          height: "550px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(209, 150, 15, 0.18) 0%, rgba(85, 0, 17, 0) 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100% !important",
          px: {
            xs: "16px !important",
            sm: "24px !important",
            md: "36px !important",
            lg: "48px !important",
          },
          display: "flex !important",
          flexDirection: "column !important",
          alignItems: "center !important",
          textAlign: "center !important",
        }}
      >
        {/* Breadcrumbs & Navigation */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          sx={{
            mb: { xs: "20px !important", md: "28px !important" },
            flexWrap: "wrap",
            gap: "10px !important",
            width: "100% !important",
          }}
        >
          <Breadcrumbs
            separator={
              <NavigateNextIcon
                fontSize="small"
                sx={{ color: "rgba(255, 255, 255, 0.5)" }}
              />
            }
            aria-label="breadcrumb"
            sx={{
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
                fontFamily: "Delight, sans-serif",
                fontSize: "13px",
              }}
            >
              Home
            </Link>
            <Link
              href="/occasions"
              style={{
                color: "rgba(255, 255, 255, 0.7)",
                textDecoration: "none",
                fontFamily: "Delight, sans-serif",
                fontSize: "13px",
              }}
            >
              Occasions
            </Link>
            <Typography
              sx={{
                color: "#D1960F",
                fontFamily: "Delight, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              {title}
            </Typography>
          </Breadcrumbs>

          <Button
            component={Link}
            href="/occasions"
            startIcon={<ArrowBackIcon fontSize="small" />}
            size="small"
            sx={{
              color: "rgba(255, 255, 255, 0.8)",
              fontFamily: "Delight, sans-serif",
              fontSize: "12px",
              textTransform: "none",
              py: "4px !important",
              px: "10px !important",
              "&:hover": {
                color: "#FFFFFF",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
              },
            }}
          >
            All Occasions
          </Button>
        </Stack>

        {/* Main Content - Centered without maxWidth */}
        <Box
          sx={{
            width: "100% !important",
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "center !important",
            textAlign: "center !important",
          }}
        >
          {/* Subtitle / Tagline */}
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "13px", sm: "15px", md: "16px" },
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#D1960F",
              mb: { xs: "8px !important", md: "10px !important" },
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            {subtitle}
          </Typography>

          {/* Title */}
          <Typography
            variant="h1"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "32px", sm: "44px", md: "52px" },
              fontWeight: 400,
              lineHeight: 1.15,
              color: "#FFFFFF",
              mb: { xs: "16px !important", md: "20px !important" },
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            {title}
          </Typography>

          {/* Description */}
          {description && (
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "14px", sm: "15.5px", md: "16px" },
                color: "rgba(255, 255, 255, 0.85)",
                lineHeight: 1.7,
                mb: { xs: "22px !important", md: "28px !important" },
                textAlign: "center !important",
                width: "100% !important",
              }}
            >
              {description}
            </Typography>
          )}

          {/* Highlight Pills */}
          {highlightPills && highlightPills.length > 0 && (
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              sx={{
                mb: { xs: "26px !important", md: "34px !important" },
                gap: "8px !important",
              }}
            >
              {highlightPills.map((pill, idx) => (
                <Chip
                  key={idx}
                  label={pill}
                  size="small"
                  sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    color: "#FFFFFF",
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    backdropFilter: "blur(4px)",
                    py: "4px !important",
                  }}
                />
              ))}
            </Stack>
          )}

          {/* Action CTAs */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              gap: { xs: "12px !important", sm: "16px !important" },
            }}
          >
            {onScrollToBoxes && (
              <Button
                variant="contained"
                onClick={onScrollToBoxes}
                endIcon={<ArrowDownwardIcon />}
                sx={{
                  backgroundColor: "#D1960F",
                  color: "#350006",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  fontSize: { xs: "13.5px", sm: "14px" },
                  px: { xs: "24px !important", sm: "30px !important" },
                  py: { xs: "12px !important", sm: "13px !important" },
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#b8830b",
                  },
                }}
              >
                Explore Curated Boxes
              </Button>
            )}
            <Button
              component={Link}
              href="/enquiry"
              variant="outlined"
              sx={{
                color: "#FFFFFF",
                borderColor: "rgba(255, 255, 255, 0.4)",
                fontFamily: "Delight, sans-serif",
                fontWeight: 600,
                fontSize: { xs: "13.5px", sm: "14px" },
                px: { xs: "20px !important", sm: "26px !important" },
                py: { xs: "12px !important", sm: "13px !important" },
                borderRadius: "8px",
                textTransform: "none",
                "&:hover": {
                  borderColor: "#FFFFFF",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                },
              }}
            >
              Bulk & Corporate Enquiry
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
