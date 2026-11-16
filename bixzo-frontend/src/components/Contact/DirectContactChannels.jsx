"use client";

import React from "react";
import { Box, Typography, Button, Stack, Divider } from "@mui/material";
import {
  WhatsAppIcon,
  PhoneCallIcon,
  MailIcon,
  ClockIcon,
  CityPinIcon,
  ArrowForwardIcon,
} from "./ContactIcons";

const contactChannels = [
  {
    id: "whatsapp",
    title: "WhatsApp Us",
    subtitle: "Quickest response for orders & curations",
    actionText: "Chat on WhatsApp",
    href: "https://wa.me/919000000000?text=Hello%20BIXZO%20team,%20I%20would%20like%20to%20enquire%20about%20snack%20boxes",
    icon: WhatsAppIcon,
    accent: "#25D366",
    badge: "Instant Chat",
  },
  {
    id: "call",
    title: "Call Us",
    subtitle: "+91 90000 00000 (Direct Concierge)",
    actionText: "Call Concierge",
    href: "tel:+919000000000",
    icon: PhoneCallIcon,
    accent: "#D1960F",
    badge: "Mon–Sat, 9AM–8PM",
  },
  {
    id: "email",
    title: "Email",
    subtitle: "support@bixzo.com / rfp@bixzo.com",
    actionText: "Send an Email",
    href: "mailto:support@bixzo.com?subject=BIXZO%20Snack%20Box%20Enquiry",
    icon: MailIcon,
    accent: "#7A1626",
    badge: "Within 4 Hours",
  },
];

export default function DirectContactChannels() {
  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        borderRadius: "18px",
        p: {
          xs: "24px !important",
          sm: "32px !important",
          md: "40px !important",
        },
        border: "1px solid #F0D5D8",
        boxShadow: "0 6px 24px rgba(53, 0, 6, 0.06)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Eyebrow */}
      <Typography
        sx={{
          fontFamily: "Delight, sans-serif",
          fontSize: "12px",
          fontWeight: 700,
          color: "#7A1626",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          mb: "6px !important",
        }}
      >
        Direct Assistance
      </Typography>

      {/* Main Heading (Exact user value) */}
      <Typography
        variant="h2"
        sx={{
          fontFamily: "Alga, serif",
          fontSize: { xs: "24px", sm: "30px", md: "34px" },
          fontWeight: 400,
          color: "#350006",
          lineHeight: 1.25,
          mb: "8px !important",
        }}
      >
        Still Need Help?
      </Typography>

      {/* Subheading (Exact user value) */}
      <Typography
        sx={{
          fontFamily: "Alga, serif",
          fontSize: { xs: "18px", sm: "20px" },
          fontWeight: 400,
          color: "#D1960F",
          mb: "10px !important",
          lineHeight: 1.3,
        }}
      >
        We&apos;re Just a Message Away.
      </Typography>

      {/* Description (Exact user value) */}
      <Typography
        sx={{
          fontFamily: "Delight, sans-serif",
          fontSize: { xs: "13.5px", sm: "14.5px" },
          color: "#666",
          lineHeight: 1.6,
          mb: "24px !important",
        }}
      >
        Whatever you need — we&apos;re here to make your BIXZO experience easy.
      </Typography>

      {/* 3 Channels: WhatsApp Us | Call Us | Email */}
      <Stack spacing={2} sx={{ gap: "16px !important", mb: "28px !important" }}>
        {contactChannels.map((channel) => {
          const Icon = channel.icon;
          return (
            <Box
              key={channel.id}
              sx={{
                p: { xs: "16px !important", sm: "18px !important" },
                borderRadius: "14px",
                backgroundColor: "#FAFAF8",
                border: "1px solid #F0D5D8",
                transition: "all 0.25s ease",
                "&:hover": {
                  borderColor: channel.accent,
                  boxShadow: "0 4px 14px rgba(53, 0, 6, 0.08)",
                  transform: "translateX(4px)",
                },
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                justifyContent="space-between"
                sx={{ gap: { xs: "12px !important", sm: "14px !important" } }}
              >
                <Stack
                  direction="row"
                  spacing={1.8}
                  alignItems="center"
                  sx={{ gap: "14px !important" }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      minWidth: 44,
                      borderRadius: "10px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #F0D5D8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: channel.accent,
                    }}
                  >
                    <Icon sx={{ fontSize: 22 }} />
                  </Box>

                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography
                        sx={{
                          fontFamily: "Alga, serif",
                          fontSize: "17px",
                          fontWeight: 400,
                          color: "#350006",
                        }}
                      >
                        {channel.title}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "12.5px",
                        color: "#666",
                        mt: "2px !important",
                      }}
                    >
                      {channel.subtitle}
                    </Typography>
                  </Box>
                </Stack>

                <Button
                  component="a"
                  href={channel.href}
                  target={channel.id === "whatsapp" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                  sx={{
                    color: "#550011",
                    borderColor: "#DDA6AD",
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 700,
                    fontSize: "12px",
                    px: "14px !important",
                    py: "6px !important",
                    borderRadius: "6px",
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    alignSelf: { xs: "stretch", sm: "center" },
                    "&:hover": {
                      borderColor: "#550011",
                      backgroundColor: "#F5ECEE",
                    },
                  }}
                >
                  {channel.actionText}
                </Button>
              </Stack>
            </Box>
          );
        })}
      </Stack>

      <Divider sx={{ my: "18px !important", borderColor: "#F5ECEE" }} />

      {/* Support Hours & Coverage Hubs */}
      <Stack
        spacing={1.5}
        sx={{
          mt: "auto !important",
          gap: "12px !important",
          backgroundColor: "#FAF5F6",
          p: { xs: "14px !important", sm: "18px !important" },
          borderRadius: "12px",
          border: "1px solid #F0D6D9",
        }}
      >
        <Stack direction="row" spacing={1.2} alignItems="center">
          <ClockIcon sx={{ fontSize: 18, color: "#7A1626" }} />
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "12.5px",
              color: "#350006",
            }}
          >
            <strong>Support Hours:</strong> Monday – Saturday, 9:00 AM – 8:00 PM
            IST
          </Typography>
        </Stack>

        <Stack direction="row" spacing={1.2} alignItems="center">
          <CityPinIcon sx={{ fontSize: 18, color: "#7A1626" }} />
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "12.5px",
              color: "#350006",
            }}
          >
            <strong>Serving Hubs:</strong> Express desk &amp; venue delivery
            across <strong>Hyderabad</strong> &amp; <strong>Chennai</strong>
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
}
