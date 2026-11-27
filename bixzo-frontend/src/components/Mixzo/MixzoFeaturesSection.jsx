"use client";

import React from "react";
import { Box, Typography, Grid, Stack } from "@mui/material";
import { mixzoFeatures } from "./mixzoData";
import { BentoBoxIcon, ClockIcon, PinDropIcon, SparklesIcon } from "./MixzoIcons";

const stepIcons = [BentoBoxIcon, SparklesIcon, ClockIcon, PinDropIcon];

export default function MixzoFeaturesSection() {
  return (
    <Box
      sx={{
        py: { xs: "36px !important", md: "52px !important" },
        px: {
          xs: "16px !important",
          sm: "24px !important",
          md: "32px !important",
        },
        backgroundColor: "#FFFFFF",
        borderRadius: { xs: "18px", md: "24px" },
        border: "1px solid #F0D5D8",
        boxShadow: "0 4px 20px rgba(53, 0, 6, 0.04)",
        my: { xs: "32px !important", md: "48px !important" },
      }}
    >
      {/* Section Header */}
      <Box sx={{ mb: { xs: "24px !important", md: "36px !important" } }}>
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
          Simple 4-Step Process
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "20px", sm: "24px", md: "26px" },
            color: "#350006",
            fontWeight: 400,
            m: "0 !important",
          }}
        >
          How MIXZO Works
        </Typography>
      </Box>

      {/* Grid container with size={{ xs: 12, md: 6 }} */}
      <Grid container spacing={{ xs: 2.5, sm: 3 }}>
        {mixzoFeatures.map((feat, idx) => {
          const Icon = stepIcons[idx] || BentoBoxIcon;

          return (
            <Grid size={{ xs: 12, md: 6 }} key={feat.step}>
              <Box
                sx={{
                  backgroundColor: "#FAFAF8",
                  borderRadius: "16px",
                  p: {
                    xs: "20px !important",
                    sm: "24px !important",
                    md: "28px !important",
                  },
                  border: "1px solid #F0D5D8",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "#D1960F",
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 24px rgba(53, 0, 6, 0.08)",
                  },
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: "14px !important" }}>
                  <Box
                    sx={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(122, 22, 38, 0.08)",
                      color: "#7A1626",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon sx={{ fontSize: "22px" }} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#D1960F",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      Step {feat.step}
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: { xs: "18px", sm: "20px" },
                        color: "#350006",
                        fontWeight: 500,
                      }}
                    >
                      {feat.title}
                    </Typography>
                  </Box>
                </Stack>

                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "14px",
                    color: "#555555",
                    lineHeight: 1.65,
                    m: "0 !important",
                  }}
                >
                  {feat.description}
                </Typography>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
