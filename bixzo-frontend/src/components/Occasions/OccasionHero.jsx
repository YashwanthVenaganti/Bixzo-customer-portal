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
        pt: { xs: "90px", md: "115px" },
        pb: { xs: 5, md: 7 },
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
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Breadcrumbs */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 3, flexWrap: "wrap", gap: 1 }}
        >
          <Breadcrumbs
            separator={
              <NavigateNextIcon
                fontSize="small"
                sx={{ color: "rgba(255, 255, 255, 0.5)" }}
              />
            }
            aria-label="breadcrumb"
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
              "&:hover": {
                color: "#FFFFFF",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
              },
            }}
          >
            All Occasions
          </Button>
        </Stack>

        {/* Main Content */}
        <Box sx={{ maxWidth: { xs: "100%", md: "850px" } }}>
          {/* Subtitle / Tagline */}
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "14px", sm: "16px" },
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#D1960F",
              mb: 1,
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
              mb: 2,
            }}
          >
            {title}
          </Typography>

          {/* Description */}
          {description && (
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "14px", sm: "16px" },
                color: "rgba(255, 255, 255, 0.85)",
                lineHeight: 1.7,
                mb: 3,
                maxWidth: "760px",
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
              sx={{ mb: 3.5 }}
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
                  }}
                />
              ))}
            </Stack>
          )}

          {/* Action CTAs */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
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
                  fontSize: "14px",
                  px: 3.5,
                  py: 1.3,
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
                fontSize: "14px",
                px: 3,
                py: 1.3,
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