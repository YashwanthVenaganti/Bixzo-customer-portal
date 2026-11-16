"use client";

import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";

export default function OccasionFeaturesSection({
  title = "The Bixzo Occasion Advantage",
  subtitle = "No messy buffets, no packaging clutter. Just individually sealed, chef-curated snack boxes crafted for memorable hospitality.",
  features = [],
}) {
  if (!features || features.length === 0) return null;

  return (
    <Box
      component="section"
      sx={{
        py: { xs: "40px !important", sm: "56px !important", md: "72px !important" },
        backgroundColor: "#FAFAF8",
        borderTop: "1px solid #F0D5D8",
        borderBottom: "1px solid #F0D5D8",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          px: { xs: "16px !important", sm: "24px !important", md: "32px !important" },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            textAlign: "center",
            maxWidth: "760px",
            mx: "auto",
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
            }}
          >
            Thoughtful Hospitality
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "26px", sm: "34px", md: "38px" },
              fontWeight: 400,
              color: "#350006",
              mb: "12px !important",
              lineHeight: 1.25,
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "14px", sm: "15.5px" },
                color: "#666",
                lineHeight: 1.6,
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        {/* Feature Cards Grid */}
        <Grid container spacing={{ xs: 2.5, md: 3 }}>
          {features.map((item, idx) => (
            <Grid size={{ xs: 12, md: 6 }} key={idx}>
              <Box
                sx={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  p: { xs: "20px !important", sm: "26px !important" },
                  height: "100%",
                  border: "1px solid #F0D5D8",
                  boxShadow: "0 2px 10px rgba(53, 0, 6, 0.03)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(53, 0, 6, 0.08)",
                    borderColor: "#DDA6AD",
                  },
                }}
              >
                {/* Icon */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "10px",
                    backgroundColor: "#F5ECEE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    mb: "16px !important",
                  }}
                >
                  {item.icon}
                </Box>

                {/* Title */}
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: "Alga, serif",
                    fontSize: "19px",
                    fontWeight: 400,
                    color: "#350006",
                    mb: "8px !important",
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "13.5px",
                    color: "#666",
                    lineHeight: 1.65,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
