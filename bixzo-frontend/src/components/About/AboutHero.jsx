"use client";

import React from "react";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Breadcrumbs,
  Chip,
  Stack,
  Button,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function AboutHero() {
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
          xs: "44px !important",
          sm: "60px !important",
          md: "76px !important",
        },
        background:
          "linear-gradient(135deg, #2A0005 0%, #350006 45%, #550011 100%)",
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
        {/* Breadcrumbs - Centered */}
        <Breadcrumbs
          separator={
            <NavigateNextIcon
              fontSize="small"
              sx={{ color: "rgba(255, 255, 255, 0.55)" }}
            />
          }
          sx={{
            mb: "16px !important",
            display: "flex !important",
            justifyContent: "center !important",
            "& .MuiBreadcrumbs-ol": {
              justifyContent: "center !important",
            },
          }}
          aria-label="breadcrumb"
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
            About Us
          </Typography>
        </Breadcrumbs>

        {/* Badge - Centered */}
        <Chip
          label="✨ Our Story & Vision"
          sx={{
            backgroundColor: "#FCD878",
            color: "#350006",
            fontWeight: 700,
            fontSize: "11px",
            fontFamily: "Delight, sans-serif",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            mb: "16px !important",
            py: "4px !important",
            display: "inline-flex !important",
            m: "0 auto 16px auto !important",
          }}
        />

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
          {/* Header Title */}
          <Typography
            variant="h1"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "30px", sm: "44px", md: "56px" },
              fontWeight: 400,
              lineHeight: 1.15,
              color: "#FFFFFF",
              mb: "18px !important",
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            Thoughtfully Packed. Made to Delight.
          </Typography>

          {/* Subtitle / Description */}
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "15px", sm: "17px", md: "19px" },
              color: "rgba(255, 255, 255, 0.9)",
              lineHeight: 1.65,
              mb: "28px !important",
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            BIXZO brings together good food, thoughtful curation and beautiful
            presentation to create boxes made for every occasion.
          </Typography>

          {/* Quick CTAs - Centered */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
            alignItems="center"
            sx={{
              gap: { xs: "12px !important", sm: "16px !important" },
              m: "0 auto !important",
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <Button
              component={Link}
              href="/boxes"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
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
                width: { xs: "100%", sm: "auto" },
                "&:hover": {
                  backgroundColor: "#FCD878",
                },
              }}
            >
              Explore BIXZO Boxes
            </Button>
            <Button
              component={Link}
              href="/mixzo"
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
                width: { xs: "100%", sm: "auto" },
                "&:hover": {
                  borderColor: "#FFFFFF",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                },
              }}
            >
              Build Your MIXZO
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
