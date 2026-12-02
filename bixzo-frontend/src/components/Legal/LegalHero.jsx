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
} from "@mui/material";
import { NavigateNextIcon, ClockIcon } from "./LegalIcons";

export default function LegalHero({
  code = "10.01",
  title = "Privacy Policy",
  heroSubtitle = "Your Privacy Matters.",
  heroDescription = "BIXZO respects your privacy and is committed to protecting the information you share with us.",
  lastUpdated = "November 2026",
}) {
  return (
    <Box
      sx={{
        backgroundColor: "#5C1628",
        pt: {
          xs: "70px !important",
          md: "100px !important",
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          pt: {
            xs: "36px !important",
            sm: "48px !important",
            md: "60px !important",
          },
          pb: {
            xs: "40px !important",
            sm: "52px !important",
            md: "68px !important",
          },
          background:
            "linear-gradient(135deg, #2A0005 0%, #350006 45%, #550011 100%)",
          color: "#FFFFFF",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: "-40%",
            right: "-10%",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(209, 150, 15, 0.18) 0%, rgba(85, 0, 17, 0) 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: "-40%",
            left: "-10%",
            width: "420px",
            height: "420px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(252, 216, 120, 0.08) 0%, rgba(53, 0, 6, 0) 70%)",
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
          <Breadcrumbs
            separator={
              <NavigateNextIcon
                sx={{ fontSize: "14px", color: "rgba(255, 255, 255, 0.5)" }}
              />
            }
            aria-label="breadcrumb"
            sx={{
              mb: { xs: "18px !important", md: "24px !important" },
              display: "flex !important",
              justifyContent: "center !important",
              "& .MuiBreadcrumbs-ol": {
                justifyContent: "center !important",
              },
              "& .MuiBreadcrumbs-li": {
                display: "inline-flex",
                alignItems: "center",
              },
            }}
          >
            <Link
              href="/"
              style={{
                textDecoration: "none",
                color: "rgba(255, 255, 255, 0.7)",
                fontFamily: "Delight, sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                transition: "color 0.2s ease",
              }}
            >
              Home
            </Link>
            <Typography
              sx={{
                color: "rgba(255, 255, 255, 0.7)",
                fontFamily: "Delight, sans-serif",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              Legal
            </Typography>
            <Typography
              sx={{
                color: "#FCD878",
                fontFamily: "Delight, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              {title}
            </Typography>
          </Breadcrumbs>

          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "12px",
              m: "0 auto 18px auto !important",
            }}
          >
            <Chip
              label={`${code} LEGAL DOCUMENT`}
              sx={{
                height: "30px !important",
                borderRadius: "999px !important",
                backgroundColor: "rgba(209, 150, 15, 0.16) !important",
                color: "#FCD878 !important",
                border: "1px solid rgba(252, 216, 120, 0.45) !important",
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.18)",
                "& .MuiChip-label": {
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.09em",
                  lineHeight: 1,
                  px: "14px !important",
                  py: "0px !important",
                },
              }}
            />

            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: "6px",
                color: "rgba(255, 255, 255, 0.72)",
              }}
            >
              <ClockIcon sx={{ fontSize: "14px", color: "#FCD878" }} />
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  lineHeight: 1,
                }}
              >
                Last Updated: {lastUpdated}
              </Typography>
            </Stack>
          </Stack>

          <Typography
            variant="h1"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "24px", sm: "30px", md: "36px" },
              fontWeight: 400,
              color: "#FFFFFF",
              lineHeight: 1.15,
              mb: { xs: "8px !important", md: "12px !important" },
              letterSpacing: "-0.01em",
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "15px", sm: "17px", md: "20px" },
              fontWeight: 400,
              color: "#FCD878",
              mb: { xs: "12px !important", md: "16px !important" },
              lineHeight: 1.3,
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            {heroSubtitle}
          </Typography>

          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "13px", sm: "14px", md: "14.5px" },
              color: "rgba(255, 255, 255, 0.85)",
              lineHeight: 1.65,
              m: "0 auto !important",
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            {heroDescription}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}