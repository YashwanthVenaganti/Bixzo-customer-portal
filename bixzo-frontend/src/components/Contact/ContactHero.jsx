"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

export default function ContactHero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        minHeight: {
          xs: "360px",
          sm: "420px",
          md: "480px",
          lg: "540px",
        },
        backgroundColor: "#521021 !important",
        color: "#FFFFFF",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        pt: {
          xs: "84px !important",
          md: "100px !important",
        },
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1440px",
          mx: "auto !important",
          height: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "repeat(12, minmax(0, 1fr))",
          },
          alignItems: "center",
          px: {
            xs: "20px !important",
            sm: "36px !important",
            md: "56px !important",
            lg: "72px !important",
          },
          boxSizing: "border-box",
        }}
      >
        {/* LEFT CONTENT */}
        <Box
          sx={{
            gridColumn: {
              xs: "1 / -1",
              md: "1 / 7",
            },
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textAlign: "left !important",
            py: {
              xs: "40px !important",
              md: "56px !important",
            },
          }}
        >
          {/* Top White Accent Line */}
          <Box
            sx={{
              width: { xs: "64px", md: "88px" },
              height: "1.5px",
              backgroundColor: "#FFFFFF",
              mb: { xs: "18px !important", md: "24px !important" },
            }}
          />

          {/* Main Heading */}
          <Typography
            component="h1"
            sx={{
              fontFamily: "'Cormorant Garamond', Alga, serif !important",
              fontSize: {
                xs: "30px",
                sm: "38px",
                md: "46px",
                lg: "54px",
              },
              fontWeight: 400,
              fontStyle: "normal",
              lineHeight: "110%",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: "#FFFFFF !important",
              textAlign: "left !important",
              mb: { xs: "14px !important", md: "18px !important" },
            }}
          >
            NEED HELP?
            <br />
            WE&apos;RE HERE.
          </Typography>

          {/* Subtitle */}
          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "13.5px",
                sm: "14.5px",
                md: "16px",
              },
              fontWeight: 300,
              lineHeight: "155%",
              letterSpacing: "0%",
              color: "rgba(255, 255, 255, 0.85) !important",
              textAlign: "left !important",
              maxWidth: "430px",
            }}
          >
            Have a question about your order, delivery, MIXZO or a bulk
            requirement? Our team is happy to help.
          </Typography>
        </Box>

        {/* RIGHT STACKED BOXES IMAGE SLOT */}
        <Box
          sx={{
            gridColumn: {
              xs: "1 / -1",
              md: "7 / -1",
            },
            height: "100%",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: {
              xs: "center",
              md: "flex-end",
            },
            position: "relative",
            zIndex: 1,
            pt: { xs: "8px !important", md: "24px !important" },
          }}
        >
          <Box
            component="img"
            src="/contact.svg" // <-- Replace with your uploaded image path
            alt="BIXZO stacked gift boxes"
            sx={{
              width: "100%",
              maxWidth: {
                xs: "360px",
                sm: "440px",
                md: "540px",
                lg: "620px",
              },
              height: "auto",
              maxHeight: {
                xs: "260px",
                sm: "320px",
                md: "420px",
                lg: "470px",
              },
              objectFit: "contain",
              objectPosition: "bottom right",
              display: "block",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}