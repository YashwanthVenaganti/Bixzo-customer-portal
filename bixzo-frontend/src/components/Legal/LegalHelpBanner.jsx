"use client";

import React from "react";
import Link from "next/link";
import { Box, Typography, Button, Stack, Grid } from "@mui/material";
import { ArrowForwardIcon } from "./LegalIcons";

export default function LegalHelpBanner() {
  return (
    <Box
      sx={{
        mt: { xs: "36px !important", md: "52px !important" },
        mb: { xs: "40px !important", md: "60px !important" },
        background:
          "linear-gradient(135deg, #2A0005 0%, #350006 45%, #550011 100%)",
        borderRadius: { xs: "18px", sm: "24px" },
        p: {
          xs: "24px !important",
          sm: "36px !important",
          md: "44px !important",
        },
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 16px 40px rgba(53, 0, 6, 0.18)",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-50%",
          right: "-20%",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(209, 150, 15, 0.18) 0%, rgba(85, 0, 17, 0) 70%)",
          filter: "blur(30px)",
          pointerEvents: "none",
        },
      }}
    >
      {/* Grid container with size={{ xs: 12, sm: 12, md: 6, lg: 6 }} */}
      <Grid container spacing={{ xs: 3, md: 4 }} alignItems="center" sx={{ width: "100% !important", m: "0 auto !important" }}>
        {/* Left Column: Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} */}
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                color: "#D1960F",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                mb: "8px !important",
              }}
            >
              Need Policy Assistance?
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "24px", sm: "30px", md: "34px" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: 1.25,
                mb: "10px !important",
              }}
            >
              Have Questions Regarding Our Terms?
            </Typography>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "14px", sm: "15px" },
                color: "rgba(255, 255, 255, 0.85)",
                lineHeight: 1.6,
                m: "0 !important",
              }}
            >
              Our team is happy to help clarify any aspect of our privacy
              standards, ordering lead times, delivery coverage in Hyderabad and
              Bengaluru, or cancellation policies.
            </Typography>
          </Box>
        </Grid>

        {/* Right Column: Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} */}
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent={{ xs: "flex-start", md: "flex-end" }}
            alignItems={{ xs: "stretch", sm: "center" }}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Link href="/contact" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon sx={{ fontSize: "16px" }} />}
                sx={{
                  backgroundColor: "#D1960F",
                  color: "#350006",
                  fontWeight: 700,
                  fontFamily: "Delight, sans-serif",
                  fontSize: "14px",
                  borderRadius: "10px",
                  px: "24px !important",
                  py: "12px !important",
                  textTransform: "none",
                  boxShadow: "0 6px 20px rgba(209, 150, 15, 0.35)",
                  width: { xs: "100%", sm: "auto" },
                  transition: "all 0.25s ease",
                  "&:hover": {
                    backgroundColor: "#FCD878",
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 24px rgba(209, 150, 15, 0.45)",
                  },
                }}
              >
                Contact Us
              </Button>
            </Link>

            <Link href="/faqs" style={{ textDecoration: "none" }}>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "rgba(255, 255, 255, 0.4)",
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontFamily: "Delight, sans-serif",
                  fontSize: "14px",
                  borderRadius: "10px",
                  px: "22px !important",
                  py: "12px !important",
                  textTransform: "none",
                  width: { xs: "100%", sm: "auto" },
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Browse FAQs
              </Button>
            </Link>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
