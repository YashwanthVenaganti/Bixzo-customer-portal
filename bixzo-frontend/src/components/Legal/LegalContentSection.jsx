"use client";

import React from "react";
import Link from "next/link";
import { Box, Typography, Grid, Stack, Button } from "@mui/material";
import { CheckIcon, ArrowForwardIcon } from "./LegalIcons";

export default function LegalContentSection({
  sections = [],
  policyCode = "10.01",
  policyTitle = "Policy Details",
}) {
  return (
    <Box sx={{ mb: { xs: "36px !important", md: "52px !important" } }}>
      {/* Section Header */}
      <Box sx={{ mb: { xs: "20px !important", md: "28px !important" } }}>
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
          Section Breakdown & Clauses
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "24px", sm: "30px" },
            color: "#350006",
            fontWeight: 400,
            m: "0 !important",
          }}
        >
          {policyTitle} Clauses
        </Typography>
      </Box>

      {/* Grid container with size={{ xs: 12, sm: 6, md: 6, lg: 6 }} */}
      <Grid container spacing={{ xs: 2.5, sm: 3 }} sx={{ width: "100% !important", m: "0 auto !important" }}>
        {sections.map((section, index) => {
          const clauseNumber = `${policyCode}.${String(index + 1).padStart(2, "0")}`;

          return (
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} key={section.id || index} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
              <Box
                id={section.id}
                sx={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  p: {
                    xs: "20px !important",
                    sm: "26px !important",
                    md: "30px !important",
                  },
                  border: "1px solid #F0D5D8",
                  boxShadow: "0 4px 16px rgba(53, 0, 6, 0.04)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "#D1960F",
                    boxShadow: "0 8px 24px rgba(53, 0, 6, 0.08)",
                  },
                }}
              >
                <Box>
                  {/* Clause Badge */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      mb: { xs: "12px !important", md: "16px !important" },
                    }}
                  >
                    <Box
                      sx={{
                        px: "10px !important",
                        py: "3px !important",
                        borderRadius: "20px",
                        backgroundColor: "rgba(122, 22, 38, 0.08)",
                        color: "#7A1626",
                        fontFamily: "Delight, sans-serif",
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                      }}
                    >
                      CLAUSE {clauseNumber}
                    </Box>
                  </Stack>

                  {/* Section Title */}
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: { xs: "20px", sm: "22px" },
                      fontWeight: 500,
                      color: "#350006",
                      mb: { xs: "12px !important", md: "14px !important" },
                      lineHeight: 1.3,
                    }}
                  >
                    {section.title}
                  </Typography>

                  {/* Lead Text */}
                  {section.leadText && (
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#350006",
                        mb: { xs: "10px !important", md: "12px !important" },
                        lineHeight: 1.5,
                      }}
                    >
                      {section.leadText}
                    </Typography>
                  )}

                  {/* Content Paragraph */}
                  {section.content && (
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "14px",
                        fontWeight: 400,
                        color: "#555555",
                        lineHeight: 1.7,
                        mb: section.points
                          ? "12px !important"
                          : "0px !important",
                      }}
                    >
                      {section.content}
                    </Typography>
                  )}

                  {/* Points / Bullet Items with SVG CheckIcon */}
                  {section.points && section.points.length > 0 && (
                    <Stack
                      spacing={1.2}
                      sx={{
                        mt: section.content
                          ? "8px !important"
                          : "0px !important",
                      }}
                    >
                      {section.points.map((pt, pIdx) => (
                        <Stack
                          key={pIdx}
                          direction="row"
                          spacing={1.25}
                          alignItems="flex-start"
                        >
                          <CheckIcon
                            sx={{
                              fontSize: "18px",
                              color: "#D1960F",
                              mt: "2px !important",
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            sx={{
                              fontFamily: "Delight, sans-serif",
                              fontSize: "13.5px",
                              color: "#444444",
                              lineHeight: 1.55,
                            }}
                          >
                            {pt}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  )}
                </Box>

                {/* Optional CTA Button (e.g. Contact Us or View Refund Policy) */}
                {section.ctaText && section.ctaHref && (
                  <Box sx={{ mt: { xs: "20px !important", md: "24px !important" } }}>
                    <Link
                      href={section.ctaHref}
                      style={{ textDecoration: "none" }}
                    >
                      <Button
                        variant="outlined"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: "16px" }} />}
                        sx={{
                          borderColor: "#7A1626",
                          color: "#7A1626",
                          fontFamily: "Delight, sans-serif",
                          fontSize: "13px",
                          fontWeight: 600,
                          textTransform: "none",
                          borderRadius: "8px",
                          px: "16px !important",
                          py: "8px !important",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            borderColor: "#350006",
                            backgroundColor: "rgba(122, 22, 38, 0.06)",
                            transform: "translateX(2px)",
                          },
                        }}
                      >
                        {section.ctaText}
                      </Button>
                    </Link>
                  </Box>
                )}
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
