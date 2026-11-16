"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
} from "@mui/material";
import { ExpandMoreIcon } from "./MixzoIcons";
import { mixzoFaqs } from "./mixzoData";

export default function MixzoFaqSection() {
  const [expanded, setExpanded] = useState("mixzo-what");

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Split FAQs into two columns for Grid size={{ xs: 12, md: 6 }}
  const midPoint = Math.ceil(mixzoFaqs.length / 2);
  const leftFaqs = mixzoFaqs.slice(0, midPoint);
  const rightFaqs = mixzoFaqs.slice(midPoint);

  return (
    <Box
      sx={{
        py: { xs: "32px !important", md: "48px !important" },
        mb: { xs: "36px !important", md: "52px !important" },
      }}
    >
      <Box sx={{ mb: { xs: "20px !important", md: "32px !important" } }}>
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
          Common Questions
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "24px", sm: "30px", md: "34px" },
            color: "#350006",
            fontWeight: 400,
            m: "0 !important",
          }}
        >
          MIXZO FAQs
        </Typography>
      </Box>

      {/* Grid container with size={{ xs: 12, md: 6 }} */}
      <Grid container spacing={{ xs: 2, sm: 2.5 }}>
        {/* Left Column: Grid size={{ xs: 12, md: 6 }} */}
        <Grid size={{ xs: 12, md: 6 }}>
          {leftFaqs.map((faq) => {
            const isPanelOpen = expanded === faq.id;
            return (
              <Accordion
                key={faq.id}
                expanded={isPanelOpen}
                onChange={handleChange(faq.id)}
                sx={{
                  mb: "14px !important",
                  borderRadius: "14px !important",
                  border: "1px solid",
                  borderColor: isPanelOpen ? "#D1960F" : "#F0D5D8",
                  backgroundColor: "#FFFFFF",
                  boxShadow: isPanelOpen
                    ? "0 4px 16px rgba(53, 0, 6, 0.06)"
                    : "0 2px 8px rgba(53, 0, 6, 0.02)",
                  "&::before": { display: "none" },
                  overflow: "hidden",
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <ExpandMoreIcon
                      sx={{
                        color: isPanelOpen ? "#D1960F" : "#7A1626",
                      }}
                    />
                  }
                  sx={{
                    px: { xs: "16px !important", sm: "20px !important" },
                    py: "6px !important",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: { xs: "15px", sm: "16px" },
                      fontWeight: 500,
                      color: isPanelOpen ? "#7A1626" : "#350006",
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    px: { xs: "16px !important", sm: "20px !important" },
                    pt: "0px !important",
                    pb: "16px !important",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "13.5px",
                      color: "#555555",
                      lineHeight: 1.65,
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Grid>

        {/* Right Column: Grid size={{ xs: 12, md: 6 }} */}
        <Grid size={{ xs: 12, md: 6 }}>
          {rightFaqs.map((faq) => {
            const isPanelOpen = expanded === faq.id;
            return (
              <Accordion
                key={faq.id}
                expanded={isPanelOpen}
                onChange={handleChange(faq.id)}
                sx={{
                  mb: "14px !important",
                  borderRadius: "14px !important",
                  border: "1px solid",
                  borderColor: isPanelOpen ? "#D1960F" : "#F0D5D8",
                  backgroundColor: "#FFFFFF",
                  boxShadow: isPanelOpen
                    ? "0 4px 16px rgba(53, 0, 6, 0.06)"
                    : "0 2px 8px rgba(53, 0, 6, 0.02)",
                  "&::before": { display: "none" },
                  overflow: "hidden",
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <ExpandMoreIcon
                      sx={{
                        color: isPanelOpen ? "#D1960F" : "#7A1626",
                      }}
                    />
                  }
                  sx={{
                    px: { xs: "16px !important", sm: "20px !important" },
                    py: "6px !important",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: { xs: "15px", sm: "16px" },
                      fontWeight: 500,
                      color: isPanelOpen ? "#7A1626" : "#350006",
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    px: { xs: "16px !important", sm: "20px !important" },
                    pt: "0px !important",
                    pb: "16px !important",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "13.5px",
                      color: "#555555",
                      lineHeight: 1.65,
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Grid>
      </Grid>
    </Box>
  );
}
