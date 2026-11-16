"use client";

import React from "react";
import Link from "next/link";
import { Box, Typography, Button, Stack, Grid } from "@mui/material";
import { WhatsAppIcon, ArrowForwardIcon } from "./FaqIcons";

export default function FaqHelpBanner() {
  return (
    <Box
      sx={{
        mt: { xs: "40px !important", md: "56px !important" },
        background:
          "linear-gradient(135deg, #2A0005 0%, #350006 45%, #550011 100%)",
        borderRadius: { xs: "18px", sm: "24px" },
        p: { xs: "24px !important", sm: "36px !important", md: "48px !important" },
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 16px 40px rgba(53, 0, 6, 0.2)",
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
              Still Have Questions?
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "24px", sm: "30px", md: "36px" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: 1.25,
                mb: "10px !important",
              }}
            >
              We&apos;re Just a Message Away.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13.5px", sm: "15px" },
                color: "rgba(255, 255, 255, 0.88)",
                lineHeight: 1.6,
              }}
            >
              Whatever you need — we&apos;re here to make your BIXZO experience
              seamless, delicious, and memorable.
            </Typography>
          </Box>
        </Grid>

        {/* Right Column: Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} */}
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              justifyContent: { xs: "flex-start", md: "flex-end" },
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                width: { xs: "100%", sm: "auto" },
                gap: { xs: "12px !important", sm: "16px !important" },
              }}
            >
              <Button
                component="a"
                href="https://wa.me/919000000000?text=Hello%20BIXZO,%20I%20have%20a%20question%20about%20ordering"
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                startIcon={<WhatsAppIcon sx={{ fontSize: 18 }} />}
                sx={{
                  backgroundColor: "#25D366",
                  color: "#FFFFFF",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  fontSize: { xs: "13px", sm: "14px" },
                  px: { xs: "20px !important", sm: "28px !important" },
                  py: "12px !important",
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#1EBE5D",
                  },
                }}
              >
                Chat on WhatsApp
              </Button>

              <Button
                component={Link}
                href="/contact"
                variant="outlined"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255, 255, 255, 0.45)",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 600,
                  fontSize: { xs: "13px", sm: "14px" },
                  px: { xs: "20px !important", sm: "26px !important" },
                  py: "12px !important",
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                  },
                }}
              >
                Contact Concierge
              </Button>
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
