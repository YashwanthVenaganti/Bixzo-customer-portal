"use client";

import React from "react";
import Link from "next/link";
import { Box, Typography, Grid, Stack } from "@mui/material";
import { legalNavTabs } from "./legalData";
import { ArrowForwardIcon } from "./LegalIcons";

export default function LegalNavTabs({ activeId = "privacy-policy" }) {
  return (
    <Box
      sx={{
        mb: { xs: "32px !important", md: "44px !important" },
        mt: { xs: "24px !important", md: "36px !important" },
      }}
    >
      <Box sx={{ mb: { xs: "14px !important", md: "20px !important" } }}>
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: "12px",
            fontWeight: 700,
            color: "#7A1626",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            mb: "4px !important",
          }}
        >
          Legal & Compliance
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "22px", sm: "26px" },
            color: "#350006",
            fontWeight: 400,
            m: "0 !important",
          }}
        >
          Explore All Legal Policies
        </Typography>
      </Box>

      <Grid
        container
        spacing={{ xs: 2, sm: 2.5 }}
        sx={{
          width: "100% !important",
          m: "0 auto !important",
        }}
      >
        {legalNavTabs.map((tab) => {
          const isActive = tab.id === activeId;
          const Icon = tab.icon;

          return (
            <Grid
              size={{ xs: 12, sm: 6, md: 6, lg: 6 }}
              key={tab.id}
              sx={{
                width: "100% !important",
                boxSizing: "border-box !important",
              }}
            >
              <Link
                href={tab.href}
                style={{ textDecoration: "none", display: "block" }}
              >
                <Box
                  sx={{
                    backgroundColor: isActive ? "#350006" : "#FFFFFF",
                    color: isActive ? "#FFFFFF" : "#350006",
                    borderRadius: "14px",
                    p: { xs: "16px !important", sm: "20px !important" },
                    border: "1.5px solid",
                    borderColor: isActive ? "#D1960F" : "#F0D5D8",
                    boxShadow: isActive
                      ? "0 8px 24px rgba(53, 0, 6, 0.16)"
                      : "0 2px 8px rgba(53, 0, 6, 0.04)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transition: "all 0.25s ease",
                    "&:hover": {
                      borderColor: "#D1960F",
                      transform: "translateY(-3px)",
                      boxShadow: "0 10px 24px rgba(53, 0, 6, 0.12)",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    sx={{
                      display: "flex",
                      columnGap: {
                        xs: "16px !important",
                        sm: "20px !important",
                        md: "24px !important",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: "40px", sm: "46px" },
                        height: { xs: "40px", sm: "46px" },
                        borderRadius: "12px",
                        backgroundColor: isActive
                          ? "rgba(209, 150, 15, 0.2)"
                          : "rgba(122, 22, 38, 0.06)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isActive ? "#FCD878" : "#7A1626",
                        flexShrink: 0,
                      }}
                    >
                      <Icon sx={{ fontSize: { xs: "22px", sm: "24px" } }} />
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: "11px",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: isActive ? "#FCD878" : "#7A1626",
                          textTransform: "uppercase",
                          mb: "2px !important",
                        }}
                      >
                        Clause {tab.code}
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: "Alga, serif",
                          fontSize: { xs: "16px", sm: "18px" },
                          fontWeight: 500,
                          color: isActive ? "#FFFFFF" : "#350006",
                          lineHeight: 1.25,
                          m: "0 !important",
                        }}
                      >
                        {tab.title}
                      </Typography>
                    </Box>
                  </Stack>

                  <Box
                    sx={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      backgroundColor: isActive
                        ? "rgba(255, 255, 255, 0.15)"
                        : "#FAFAF8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isActive ? "#FCD878" : "#7A1626",
                      flexShrink: 0,
                      ml: "12px !important",
                    }}
                  >
                    <ArrowForwardIcon sx={{ fontSize: "16px" }} />
                  </Box>
                </Box>
              </Link>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
