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
          display: "flex !important",
          flexDirection: "column !important",
          alignItems: "center !important",
          textAlign: "center !important",
        }}
      >
        {/* Header - Centered */}
        <Box
          sx={{
            textAlign: "center !important",
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "center !important",
            justifyContent: "center !important",
            width: "100% !important",
            mb: { xs: "24px !important", sm: "32px !important", md: "40px !important" },
            m: { xs: "0 auto 24px auto !important", sm: "0 auto 32px auto !important", md: "0 auto 40px auto !important" },
            p: "0px !important",
          }}
        >
          <Box
            sx={{
              display: "inline-flex !important",
              alignItems: "center !important",
              justifyContent: "center !important",
              gap: 0.8,
              mb: "8px !important",
              m: "0 auto 8px auto !important",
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
                textAlign: "center !important",
              }}
            >
              Need Clarification?
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "24px !important", sm: "30px !important", md: "36px !important" },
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
                fontSize: { xs: "13.5px !important", sm: "15px !important" },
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

        {/* FAQs Accordions - Centered */}
        <Box
          sx={{
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "center !important",
            justifyContent: "center !important",
            width: "100% !important",
            gap: "12px !important",
            m: "0 auto !important",
            p: "0px !important",
          }}
        >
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
                  width: "100% !important",
                  m: "0 auto !important",
                  border: "1px solid",
                  borderColor: isCurrentExpanded ? "#550011" : "#F0D5D8",
                  borderRadius: "12px !important",
                  overflow: "hidden",
                  transition: "all 0.25s ease",
                  backgroundColor: isCurrentExpanded ? "#FAF5F6" : "#FAFAF8",
                  boxSizing: "border-box !important",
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
                    textAlign: "center !important",
                    "& .MuiAccordionSummary-content": {
                      my: 1,
                      justifyContent: "center !important",
                      textAlign: "center !important",
                      display: "flex !important",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: { xs: "14px !important", sm: "15.5px !important" },
                      fontWeight: 700,
                      color: isCurrentExpanded ? "#550011" : "#350006",
                      lineHeight: 1.4,
                      textAlign: "center !important",
                      width: "100% !important",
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
                    textAlign: "center !important",
                    display: "flex !important",
                    justifyContent: "center !important",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: { xs: "13.5px !important", sm: "14px !important" },
                      color: "#555555",
                      lineHeight: 1.7,
                      textAlign: "center !important",
                      width: "100% !important",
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
