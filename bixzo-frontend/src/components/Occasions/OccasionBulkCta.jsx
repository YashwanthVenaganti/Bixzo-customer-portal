"use client";

import React from "react";
import Link from "next/link";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TuneIcon from "@mui/icons-material/Tune";

export default function OccasionBulkCta({
  title = "Planning a Large Gathering or Need Custom Branding?",
  description = "Speak with our dedicated Event Concierge for volume discounts, customized menus, complimentary company logo sleeves, and scheduled venue dispatch.",
  primaryBtnText = "Submit Event Enquiry",
  primaryBtnHref = "/enquiry",
  secondaryBtnText = "Build Custom Box (MIXZO)",
  secondaryBtnHref = "/mixzo",
}) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: "32px !important", sm: "48px !important", md: "64px !important" },
        px: { xs: "16px !important", sm: "24px !important", md: "36px !important", lg: "48px !important" },
        m: "0px !important",
        width: "100% !important",
        backgroundColor: "#FFFFFF",
        boxSizing: "border-box !important",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          px: { xs: "0px !important", sm: "16px !important", md: "24px !important" },
          m: "0 auto !important",
          width: "100% !important",
          boxSizing: "border-box !important",
        }}
      >
        <Box
          sx={{
            background:
              "linear-gradient(135deg, #2A0005 0%, #350006 45%, #550011 100%)",
            borderRadius: { xs: "18px", sm: "24px" },
            p: { xs: "24px !important", sm: "36px !important", md: "48px !important" },
            m: "0px !important",
            width: "100% !important",
            boxSizing: "border-box !important",
            color: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 16px 40px rgba(53, 0, 6, 0.2)",
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "center !important",
            textAlign: "center !important",
            "&::before": {
              content: '""',
              position: "absolute",
              top: "-50%",
              right: "-20%",
              width: "450px",
              height: "450px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(209, 150, 15, 0.15) 0%, rgba(85, 0, 17, 0) 70%)",
              filter: "blur(30px)",
              pointerEvents: "none",
            },
          }}
        >
          <Box
            sx={{
              width: "100% !important",
              position: "relative",
              zIndex: 1,
              display: "flex !important",
              flexDirection: "column !important",
              alignItems: "center !important",
              textAlign: "center !important",
              p: "0px !important",
              m: "0 auto !important",
            }}
          >
            {/* Badge - Centered */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                color: "#D1960F",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                mb: "10px !important",
                textAlign: "center !important",
              }}
            >
              Custom Event Concierge
            </Typography>

            {/* Title - Centered without maxWidth */}
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "24px !important", sm: "32px !important", md: "40px !important" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: 1.2,
                mb: { xs: "12px !important", md: "16px !important" },
                m: { xs: "0 auto 12px auto !important", md: "0 auto 16px auto !important" },
                textAlign: "center !important",
                width: "100% !important",
              }}
            >
              {title}
            </Typography>

            {/* Description - Centered without maxWidth */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13.5px !important", sm: "15px !important", md: "16px !important" },
                color: "rgba(255, 255, 255, 0.85)",
                lineHeight: 1.7,
                mb: { xs: "20px !important", md: "28px !important" },
                m: { xs: "0 auto 20px auto !important", md: "0 auto 28px auto !important" },
                textAlign: "center !important",
                width: "100% !important",
              }}
            >
              {description}
            </Typography>

            {/* Actions - Centered */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems="center"
              justifyContent="center"
              sx={{
                gap: { xs: "12px !important", sm: "16px !important" },
                m: "0 auto !important",
                p: "0px !important",
                width: { xs: "100%", sm: "auto" },
              }}
            >
              <Button
                component={Link}
                href={primaryBtnHref}
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: "#D1960F",
                  color: "#350006",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  fontSize: { xs: "13px !important", sm: "14px !important" },
                  px: { xs: "24px !important", sm: "28px !important" },
                  py: { xs: "11px !important", sm: "13px !important" },
                  m: "0px !important",
                  borderRadius: "8px",
                  textTransform: "none",
                  width: { xs: "100%", sm: "auto" },
                  "&:hover": {
                    backgroundColor: "#b8830b",
                  },
                }}
              >
                {primaryBtnText}
              </Button>

              <Button
                component={Link}
                href={secondaryBtnHref}
                variant="outlined"
                startIcon={<TuneIcon />}
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255, 255, 255, 0.4)",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 600,
                  fontSize: { xs: "13px !important", sm: "14px !important" },
                  px: { xs: "20px !important", sm: "24px !important" },
                  py: { xs: "11px !important", sm: "13px !important" },
                  m: "0px !important",
                  borderRadius: "8px",
                  textTransform: "none",
                  width: { xs: "100%", sm: "auto" },
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                  },
                }}
              >
                {secondaryBtnText}
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
