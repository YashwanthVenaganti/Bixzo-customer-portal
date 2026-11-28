"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

export default function EnquiryHero() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: {
          xs: "auto",
          md: "460px",
          lg: "520px",
        },
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          md: "45% 55%",
        },
        overflow: "hidden",
        pt: {
          xs: "64px !important",
          md: "80px !important",
        },
        boxSizing: "border-box",
      }}
    >
      {/* LEFT BURGUNDY CONTENT PANEL */}
      <Box
        sx={{
          width: "100%",
          height: "100%",
          backgroundColor: "#4F1221",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          textAlign: "left !important",
          px: {
            xs: "24px !important",
            sm: "40px !important",
            md: "48px !important",
            lg: "64px !important",
          },
          py: {
            xs: "48px !important",
            sm: "60px !important",
            md: "64px !important",
          },
          boxSizing: "border-box",
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontFamily: "'Cormorant Garamond', Alga, serif !important",
            fontSize: {
              xs: "28px",
              sm: "36px",
              md: "42px",
              lg: "48px",
            },
            fontWeight: 400,
            fontStyle: "normal",
            lineHeight: "112%",
            letterSpacing: "0.02em",
            textTransform: "uppercase",
            color: "#FFFFFF !important",
            textAlign: "left !important",
            mb: { xs: "16px !important", md: "20px !important" },
          }}
        >
          TELL US ABOUT YOUR
          <br />
          REQUIREMENTS.
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Source Serif 4', serif !important",
            fontSize: {
              xs: "13.5px",
              sm: "14.5px",
              md: "15.5px",
            },
            fontWeight: 300,
            lineHeight: "160%",
            letterSpacing: "0%",
            color: "rgba(255, 255, 255, 0.82) !important",
            textAlign: "left !important",
            maxWidth: "430px",
          }}
        >
          Planning an event, corporate gathering, celebration or gifting
          requirement? Share your details with us, and our team will help you
          find the perfect BIXZO boxes.
        </Typography>
      </Box>

      {/* RIGHT STACKED BOXES IMAGE PANEL */}
      <Box
        sx={{
          width: "100%",
          height: {
            xs: "320px",
            sm: "400px",
            md: "100%",
          },
          backgroundColor: "#F3E6D8",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src="/enquiry.svg" // <-- Replace with your uploaded image path
          alt="BIXZO stacked gift boxes"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </Box>
    </Box>
  );
}