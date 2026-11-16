"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Stack,
  Button,
} from "@mui/material";
import {
  ExpandMoreIcon,
  HelpCircleIcon,
  ArrowForwardIcon,
} from "./FaqIcons";

export default function FaqAccordionSection({
  categories = [],
  searchTerm = "",
  onClearSearch,
}) {
  const [expanded, setExpanded] = useState("ordering-0");

  const handleAccordionChange = (panelId) => (event, isExpanded) => {
    setExpanded(isExpanded ? panelId : false);
  };

  // Filter categories and questions based on search term
  const filteredCategories = categories
    .map((category) => {
      const matchingFaqs = category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return {
        ...category,
        faqs: matchingFaqs,
      };
    })
    .filter((category) => category.faqs.length > 0);

  if (filteredCategories.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: { xs: "48px !important", md: "64px !important" },
          px: { xs: "16px !important", md: "24px !important" },
          borderRadius: "16px",
          backgroundColor: "#FFFFFF",
          border: "1px dashed #E6B3B8",
          my: "24px !important",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "22px", sm: "26px" },
            color: "#350006",
            mb: "8px !important",
          }}
        >
          No matching questions found
        </Typography>
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: "14px",
            color: "#666",
            mb: "16px !important",
          }}
        >
          Try searching for keywords like &ldquo;minimum order&rdquo;, &ldquo;10
          hours&rdquo;, &ldquo;MIXZO&rdquo;, or &ldquo;delivery&rdquo;.
        </Typography>
        <Button
          variant="outlined"
          onClick={onClearSearch}
          sx={{
            color: "#550011",
            borderColor: "#550011",
            fontFamily: "Delight, sans-serif",
            fontWeight: 600,
            textTransform: "none",
            px: "20px !important",
            py: "8px !important",
            borderRadius: "8px",
          }}
        >
          Clear Search
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: { xs: "32px !important", md: "44px !important" },
      }}
    >
      {filteredCategories.map((cat) => {
        const Icon = cat.icon;
        return (
          <Box
            key={cat.id}
            id={cat.id}
            sx={{
              backgroundColor: "#FFFFFF",
              borderRadius: "18px",
              p: {
                xs: "20px !important",
                sm: "28px !important",
                md: "36px !important",
              },
              border: "1px solid #F0D5D8",
              boxShadow: "0 4px 20px rgba(53, 0, 6, 0.04)",
            }}
          >
            {/* Category Header */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              justifyContent="space-between"
              sx={{
                mb: { xs: "18px !important", sm: "24px !important" },
                pb: "16px !important",
                borderBottom: "1px solid #F5ECEE",
                gap: "10px !important",
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                sx={{ gap: "12px !important" }}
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
                    variant="h2"
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: { xs: "22px", sm: "26px" },
                      fontWeight: 400,
                      color: "#350006",
                      lineHeight: 1.25,
                    }}
                  >
                    {cat.number}. {cat.name}
                  </Typography>
                  {cat.summary && (
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "12.5px",
                        color: "#777",
                        mt: "2px !important",
                      }}
                    >
                      {cat.summary}
                    </Typography>
                  )}
                </Box>
              </Stack>

              <Chip
                label={`${cat.faqs.length} ${cat.faqs.length === 1 ? "Question" : "Questions"}`}
                size="small"
                sx={{
                  backgroundColor: "#F5ECEE",
                  color: "#7A1626",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  fontSize: "11px",
                }}
              />
            </Stack>

            {/* Accordion List for this category */}
            <Stack spacing={1.5} sx={{ gap: "12px !important" }}>
              {cat.faqs.map((faq, idx) => {
                const panelId = `${cat.id}-${idx}`;
                const isCurrentExpanded = expanded === panelId;

                return (
                  <Accordion
                    key={idx}
                    expanded={isCurrentExpanded}
                    onChange={handleAccordionChange(panelId)}
                    disableGutters
                    elevation={0}
                    sx={{
                      border: "1px solid",
                      borderColor: isCurrentExpanded ? "#550011" : "#F0D5D8",
                      borderRadius: "12px !important",
                      overflow: "hidden",
                      transition: "all 0.25s ease",
                      backgroundColor: isCurrentExpanded
                        ? "#FAF5F6"
                        : "#FAFAF8",
                      "&::before": { display: "none" },
                      "&:hover": {
                        borderColor: "#DDA6AD",
                      },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        <ExpandMoreIcon
                          sx={{
                            color: isCurrentExpanded ? "#550011" : "#7A1626",
                            transition: "transform 0.2s ease",
                          }}
                        />
                      }
                      sx={{
                        px: { xs: "16px !important", sm: "22px !important" },
                        py: "10px !important",
                        "& .MuiAccordionSummary-content": {
                          my: "4px !important",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px !important",
                        },
                      }}
                    >
                      <HelpCircleIcon
                        sx={{
                          fontSize: 16,
                          color: isCurrentExpanded ? "#D1960F" : "#888",
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: { xs: "14.5px", sm: "15.5px" },
                          fontWeight: 700,
                          color: isCurrentExpanded ? "#550011" : "#350006",
                          lineHeight: 1.4,
                        }}
                      >
                        {faq.question}
                      </Typography>
                    </AccordionSummary>

                    <AccordionDetails
                      sx={{
                        px: { xs: "16px !important", sm: "22px !important" },
                        pt: "0px !important",
                        pb: "18px !important",
                        pl: { xs: "38px !important", sm: "46px !important" },
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: "14px",
                          color: "#555",
                          lineHeight: 1.7,
                        }}
                      >
                        {faq.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </Stack>

            {/* Optional Category CTA (e.g. Category 06: Enquire for Bulk Orders) */}
            {cat.cta && (
              <Box
                sx={{
                  mt: "20px !important",
                  pt: "16px !important",
                  borderTop: "1px dashed #F0D5D8",
                }}
              >
                <Button
                  component={Link}
                  href={cat.cta.href}
                  variant="contained"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    backgroundColor: "#550011",
                    color: "#FFFFFF",
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 700,
                    fontSize: "13.5px",
                    px: "22px !important",
                    py: "10px !important",
                    borderRadius: "8px",
                    textTransform: "none",
                    boxShadow: "0 4px 12px rgba(85, 0, 17, 0.2)",
                    "&:hover": {
                      backgroundColor: "#350006",
                    },
                  }}
                >
                  {cat.cta.text}
                </Button>
              </Box>
            )}

            {/* Optional Category Note (e.g. Category 10: Cancellation & Refund Policy) */}
            {cat.note && (
              <Box
                sx={{
                  mt: "18px !important",
                  p: "14px !important",
                  borderRadius: "10px",
                  backgroundColor: "#FAF5F6",
                  border: "1px solid #F0D6D9",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "13px",
                    color: "#550011",
                    fontWeight: 600,
                  }}
                >
                  📌 {cat.note}
                </Typography>
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
}
