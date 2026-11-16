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
        py: { xs: "36px !important", sm: "48px !important", md: "64px !important" },
        backgroundColor: "#FFFFFF",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          px: { xs: "16px !important", sm: "24px !important", md: "32px !important" },
        }}
      >
        <Box
          sx={{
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
                "radial-gradient(circle, rgba(209, 150, 15, 0.15) 0%, rgba(85, 0, 17, 0) 70%)",
              filter: "blur(30px)",
              pointerEvents: "none",
            },
          }}
        >
          <Box
            sx={{
              maxWidth: "760px",
              position: "relative",
              zIndex: 1,
            }}
          >
            {/* Badge */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                color: "#D1960F",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                mb: "10px !important",
              }}
            >
              Custom Event Concierge
            </Typography>

            {/* Title */}
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "26px", sm: "34px", md: "40px" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: 1.2,
                mb: { xs: "14px !important", md: "18px !important" },
              }}
            >
              {title}
            </Typography>

            {/* Description */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "14px", sm: "15.5px", md: "16px" },
                color: "rgba(255, 255, 255, 0.85)",
                lineHeight: 1.7,
                mb: { xs: "24px !important", md: "32px !important" },
              }}
            >
              {description}
            </Typography>

            {/* Actions */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems={{ xs: "stretch", sm: "center" }}
              sx={{ gap: { xs: "12px !important", sm: "16px !important" } }}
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
                  fontSize: "14px",
                  px: 3.5,
                  py: 1.4,
                  borderRadius: "8px",
                  textTransform: "none",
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
                  fontSize: "14px",
                  px: 3,
                  py: 1.4,
                  borderRadius: "8px",
                  textTransform: "none",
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
