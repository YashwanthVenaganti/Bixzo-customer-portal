"use client";

import React from "react";
import Link from "next/link";
import { Box, Container, Typography, Button, Stack, Grid } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TuneIcon from "@mui/icons-material/Tune";

export default function AboutFinalCta() {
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
            p: { xs: "28px !important", sm: "40px !important", md: "52px !important" },
            color: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 16px 40px rgba(53, 0, 6, 0.2)",
            width: "100% !important",
            boxSizing: "border-box !important",
            "&::before": {
              content: '""',
              position: "absolute",
              top: "-50%",
              right: "-20%",
              width: "450px",
              height: "450px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(209, 150, 15, 0.18) 0%, rgba(85, 0, 17, 0) 70%)",
              filter: "blur(30px)",
              pointerEvents: "none",
            },
          }}
        >
          <Grid container spacing={{ xs: 3, md: 4 }} alignItems="center" sx={{ width: "100% !important", m: "0 auto !important" }}>
            {/* Text Information: Grid size={{ xs: 12, md: 6 }} */}
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
              <Box sx={{ position: "relative", zIndex: 1 }}>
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
                  Unbox The Experience
                </Typography>

                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: "Alga, serif",
                    fontSize: { xs: "26px", sm: "34px", md: "40px" },
                    fontWeight: 400,
                    color: "#FFFFFF",
                    lineHeight: 1.2,
                    mb: "14px !important",
                  }}
                >
                  Beautifully Boxed - Because the first impression matters.
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "14px", sm: "16px" },
                    color: "rgba(255, 255, 255, 0.88)",
                    lineHeight: 1.7,
                  }}
                >
                  Every BIXZO is carefully packed to look as good as it feels to open.
                </Typography>
              </Box>
            </Grid>

            {/* CTAs: Grid size={{ xs: 12, md: 6 }} */}
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  justifyContent: { xs: "flex-start", md: "flex-end" },
                }}
              >
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    gap: { xs: "12px !important", sm: "16px !important" },
                  }}
                >
                  <Button
                    component={Link}
                    href="/boxes"
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: "#D1960F",
                      color: "#350006",
                      fontFamily: "Delight, sans-serif",
                      fontWeight: 700,
                      fontSize: "14px",
                      px: { xs: "24px !important", sm: "32px !important" },
                      py: "14px !important",
                      borderRadius: "8px",
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#b8830b",
                      },
                    }}
                  >
                    Explore BIXZO Boxes
                  </Button>

                  <Button
                    component={Link}
                    href="/mixzo"
                    variant="outlined"
                    startIcon={<TuneIcon />}
                    sx={{
                      color: "#FFFFFF",
                      borderColor: "rgba(255, 255, 255, 0.4)",
                      fontFamily: "Delight, sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      px: { xs: "20px !important", sm: "28px !important" },
                      py: "14px !important",
                      borderRadius: "8px",
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#FFFFFF",
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                      },
                    }}
                  >
                    Build Your MIXZO
                  </Button>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
