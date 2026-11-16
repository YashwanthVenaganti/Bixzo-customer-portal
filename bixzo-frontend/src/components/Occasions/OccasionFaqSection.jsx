"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  SvgIcon,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function HelpOutlineIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z" />
    </SvgIcon>
  );
}

export default function OccasionFaqSection({
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about catering, order customization, and delivery.",
  faqs = [],
}) {
  const [expanded, setExpanded] = useState(false);

  if (!faqs || faqs.length === 0) return null;

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: "36px !important", sm: "48px !important", md: "64px !important" },
        backgroundColor: "#FFFFFF",
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          px: { xs: "16px !important", sm: "24px !important", md: "32px !important" },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: "28px !important", md: "40px !important" },
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.8,
              mb: "8px !important",
            }}
          >
            <HelpOutlineIcon sx={{ fontSize: 16, color: "#7A1626" }} />
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                color: "#7A1626",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Need Clarification?
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "26px", sm: "32px", md: "36px" },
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
                fontSize: { xs: "14px", sm: "15px" },
                color: "#666",
                lineHeight: 1.6,
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        {/* FAQs Accordions */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {faqs.map((faq, idx) => {
            const panelId = `panel-${idx}`;
            const isCurrentExpanded = expanded === panelId;

            return (
              <Accordion
                key={idx}
                expanded={isCurrentExpanded}
                onChange={handleChange(panelId)}
                disableGutters
                elevation={0}
                sx={{
                  border: "1px solid",
                  borderColor: isCurrentExpanded ? "#550011" : "#F0D5D8",
                  borderRadius: "12px !important",
                  overflow: "hidden",
                  transition: "all 0.25s ease",
                  backgroundColor: isCurrentExpanded ? "#FAF5F6" : "#FAFAF8",
                  "&::before": { display: "none" },
                  "&:hover": {
                    borderColor: "#C98892",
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
                    px: { xs: 2, sm: 3 },
                    py: 1,
                    "& .MuiAccordionSummary-content": {
                      my: 1,
                    },
                  }}
                >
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
                    px: { xs: 2, sm: 3 },
                    pt: 0,
                    pb: 2.5,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "14px",
                      color: "#555555",
                      lineHeight: 1.7,
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
