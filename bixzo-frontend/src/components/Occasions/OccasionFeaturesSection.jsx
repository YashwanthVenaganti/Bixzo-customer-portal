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
        py: { xs: "32px !important", sm: "48px !important", md: "64px !important" },
        px: { xs: "16px !important", sm: "24px !important", md: "36px !important", lg: "48px !important" },
        m: "0px !important",
        width: "100% !important",
        backgroundColor: "#FAFAF8",
        borderTop: "1px solid #F0D5D8",
        borderBottom: "1px solid #F0D5D8",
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
          display: "flex !important",
          flexDirection: "column !important",
          alignItems: "center !important",
          textAlign: "center !important",
        }}
      >
        {/* Header - Centered without maxWidth */}
        <Box
          sx={{
            textAlign: "center !important",
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "center !important",
            justifyContent: "center !important",
            width: "100% !important",
            mx: "auto !important",
            mb: { xs: "24px !important", sm: "32px !important", md: "40px !important" },
            m: { xs: "0 auto 24px auto !important", sm: "0 auto 32px auto !important", md: "0 auto 40px auto !important" },
            p: "0px !important",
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
            Thoughtful Hospitality
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "24px !important", sm: "32px !important", md: "38px !important" },
              fontWeight: 400,
              color: "#350006",
              mb: "10px !important",
              m: "0 auto 10px auto !important",
              lineHeight: 1.25,
              textAlign: "center !important",
              width: "100% !important",
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13.5px !important", sm: "15.5px !important" },
                color: "#666",
                lineHeight: 1.6,
                textAlign: "center !important",
                width: "100% !important",
                m: "0 auto !important",
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        {/* Feature Cards Grid - Full Width without maxWidth */}
        <Grid
          container
          spacing={{ xs: 2, sm: 2.5, md: 3 }}
          sx={{
            width: "100% !important",
            m: "0 auto !important",
            p: "0px !important",
            boxSizing: "border-box !important",
          }}
        >
          {features.map((item, idx) => (
            <Grid
              key={idx}
              size={{ xs: 12, sm: 6, md: 6, lg: 6 }}
              sx={{
                width: "100% !important",
                p: { xs: "6px !important", sm: "8px !important", md: "10px !important", lg: "12px !important" },
                m: { xs: "0 0 12px 0 !important", sm: "0 0 14px 0 !important", md: "0 0 16px 0 !important", lg: "16px 0 !important" },
                boxSizing: "border-box !important",
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#FFFFFF !important",
                  borderRadius: { xs: "12px !important", sm: "14px !important" },
                  p: { xs: "18px !important", sm: "24px !important", md: "26px !important" },
                  m: "0px !important",
                  height: "100% !important",
                  width: "100% !important",
                  border: "1px solid #F0D5D8",
                  boxShadow: "0 2px 10px rgba(53, 0, 6, 0.03)",
                  display: "flex !important",
                  flexDirection: "column !important",
                  alignItems: "center !important",
                  textAlign: "center !important",
                  boxSizing: "border-box !important",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(53, 0, 6, 0.08)",
                    borderColor: "#DDA6AD",
                  },
                }}
              >
                {/* Icon - Centered */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "10px",
                    backgroundColor: "#F5ECEE",
                    display: "flex !important",
                    alignItems: "center !important",
                    justifyContent: "center !important",
                    fontSize: "24px",
                    mb: "14px !important",
                    m: "0 auto 14px auto !important",
                  }}
                >
                  {item.icon}
                </Box>

                {/* Title - Centered */}
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: "Alga, serif",
                    fontSize: { xs: "17px !important", sm: "19px !important" },
                    fontWeight: 400,
                    color: "#350006",
                    mb: "8px !important",
                    m: "0 auto 8px auto !important",
                    lineHeight: 1.3,
                    textAlign: "center !important",
                    width: "100% !important",
                  }}
                >
                  {item.title}
                </Typography>

                {/* Description - Centered */}
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "13px !important", sm: "13.5px !important" },
                    color: "#666",
                    lineHeight: 1.65,
                    textAlign: "center !important",
                    width: "100% !important",
                    m: "0 auto !important",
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
