"use client";

import React from "react";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Breadcrumbs,
  Chip,
} from "@mui/material";
import { NavigateNextIcon } from "./ContactIcons";

export default function ContactHero() {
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
          sm: "58px !important",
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
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          px: {
            xs: "16px !important",
            sm: "24px !important",
            md: "32px !important",
          },
        }}
      >
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={
            <NavigateNextIcon
              fontSize="small"
              sx={{ color: "rgba(255, 255, 255, 0.55)" }}
            />
          }
          sx={{ mb: "16px !important" }}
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
            Contact Us
          </Typography>
        </Breadcrumbs>

        {/* Badge */}
        <Chip
          label="✨ Concierge & Support"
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
          }}
        />

        {/* Header Title (Exact user value) */}
        <Typography
          variant="h1"
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "34px", sm: "46px", md: "56px" },
            fontWeight: 400,
            lineHeight: 1.15,
            color: "#FFFFFF",
            mb: "16px !important",
          }}
        >
          Need Help? We&apos;re Here.
        </Typography>

        {/* Subtitle (Exact user value) */}
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: { xs: "15px", sm: "17px", md: "18.5px" },
            color: "rgba(255, 255, 255, 0.9)",
            lineHeight: 1.65,
            maxWidth: "760px",
          }}
        >
          Have a question about your order, delivery, MIXZO or a bulk
          requirement? Our team is happy to help.
        </Typography>
      </Container>
    </Box>
  );
}
