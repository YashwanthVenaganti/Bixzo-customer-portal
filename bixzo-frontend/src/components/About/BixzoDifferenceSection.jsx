"use client";

import React from "react";
import { Box, Container, Typography, Grid, Stack } from "@mui/material";
import {
  CuratedCareIcon,
  EveryOccasionIcon,
  EasyCustomizeIcon,
  PackedToImpressIcon,
} from "./AboutIcons";

const differences = [
  {
    id: "curated-care",
    title: "Curated with Care",
    description:
      "Thoughtfully selected snacks, made for every kind of moment.",
    icon: CuratedCareIcon,
    accent: "#D1960F",
  },
  {
    id: "every-occasion",
    title: "Made for Every Occasion",
    description:
      "From everyday snacking to celebrations, gifting and events.",
    icon: EveryOccasionIcon,
    accent: "#7A1626",
  },
  {
    id: "easy-customize",
    title: "Easy to Customize",
    description: "Create your own combination with MIXZO.",
    icon: EasyCustomizeIcon,
    accent: "#550011",
  },
  {
    id: "packed-impress",
    title: "Packed to Impress",
    description:
      "Beautifully presented, right down to the last detail.",
    icon: PackedToImpressIcon,
    accent: "#D1960F",
  },
];

export default function BixzoDifferenceSection() {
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
        {/* Section Header - Centered without maxWidth */}
        <Box
          sx={{
            textAlign: "center !important",
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "center !important",
            justifyContent: "center !important",
            width: "100% !important",
            mx: "auto !important",
            mb: { xs: "28px !important", md: "44px !important" },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              color: "#7A1626",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              mb: "8px !important",
              textAlign: "center !important",
            }}
          >
            Why Choose Bixzo
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "28px", sm: "36px", md: "44px" },
              fontWeight: 400,
              color: "#350006",
              mb: "12px !important",
              lineHeight: 1.2,
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            The BIXZO Difference
          </Typography>

          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "14px", sm: "16px" },
              color: "#666",
              lineHeight: 1.6,
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            Experience a higher standard of snacking where flavor, aesthetic, and
            portion perfection come together seamlessly.
          </Typography>
        </Box>

        {/* 4 Cards in Responsive Full-Width Grid */}
        <Grid
          container
          spacing={{ xs: 2, sm: 2.5, md: 3 }}
          sx={{ width: "100% !important", m: "0 auto !important", boxSizing: "border-box !important" }}
        >
          {differences.map((item) => {
            const Icon = item.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} key={item.id} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
                <Box
                  sx={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "16px",
                    p: {
                      xs: "20px !important",
                      sm: "26px !important",
                      md: "32px !important",
                    },
                    height: "100%",
                    width: "100% !important",
                    border: "1px solid #F0D5D8",
                    boxShadow: "0 4px 18px rgba(53, 0, 6, 0.04)",
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: { xs: "16px !important", sm: "22px !important" },
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 12px 30px rgba(53, 0, 6, 0.1)",
                      borderColor: "#D1960F",
                    },
                  }}
                >
                  {/* Premium Icon Badge */}
                  <Box
                    sx={{
                      width: { xs: 56, sm: 64 },
                      height: { xs: 56, sm: 64 },
                      minWidth: { xs: 56, sm: 64 },
                      borderRadius: "14px",
                      backgroundColor: "#FAF4F5",
                      border: "1px solid #F0D5D8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.accent,
                      boxShadow: "0 4px 12px rgba(85, 0, 17, 0.06)",
                    }}
                  >
                    <Icon sx={{ fontSize: { xs: 28, sm: 32 } }} />
                  </Box>

                  {/* Text Content */}
                  <Stack spacing={0.6} sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: { xs: "20px", sm: "22px" },
                        fontWeight: 400,
                        color: "#350006",
                        lineHeight: 1.3,
                        mb: "4px !important",
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: { xs: "13.5px", sm: "14.5px" },
                        color: "#666",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Stack>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
