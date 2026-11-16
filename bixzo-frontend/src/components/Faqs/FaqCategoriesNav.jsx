"use client";

import React from "react";
import { Box, Typography, Grid, Stack } from "@mui/material";
import { ArrowForwardIcon } from "./FaqIcons";

export default function FaqCategoriesNav({ categories = [] }) {
  const scrollToCategory = (categoryId) => {
    const el = document.getElementById(categoryId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box sx={{ mb: { xs: "32px !important", md: "48px !important" } }}>
      <Box sx={{ mb: { xs: "18px !important", md: "24px !important" } }}>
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
          Browse Topics
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "24px", sm: "28px" },
            color: "#350006",
            fontWeight: 400,
          }}
        >
          Quick FAQ Categories
        </Typography>
      </Box>

      {/* Grid size={{ xs: 12, md: 6 }} */}
      <Grid container spacing={{ xs: 2, sm: 2.5 }}>
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Grid size={{ xs: 12, md: 6 }} key={cat.id}>
              <Box
                onClick={() => scrollToCategory(cat.id)}
                sx={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  p: { xs: "16px !important", sm: "20px !important" },
                  border: "1px solid #F0D5D8",
                  boxShadow: "0 2px 10px rgba(53, 0, 6, 0.03)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "#D1960F",
                    transform: "translateY(-3px)",
                    boxShadow: "0 8px 24px rgba(53, 0, 6, 0.08)",
                  },
                }}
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
                      backgroundColor: "#FAF5F6",
                      color: "#550011",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #F0D5D8",
                    }}
                  >
                    <Icon sx={{ fontSize: 22 }} />
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: "17px",
                        fontWeight: 400,
                        color: "#350006",
                      }}
                    >
                      {cat.number}. {cat.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "12px",
                        color: "#777",
                        mt: "2px !important",
                      }}
                    >
                      {cat.faqs.length} questions
                    </Typography>
                  </Box>
                </Stack>

                <ArrowForwardIcon sx={{ fontSize: 18, color: "#7A1626" }} />
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
