"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const BURGUNDY = "#521021";

export default function FaqAccordionSection({
  categories = [],
  selectedCategory = "",
}) {
  const [expanded, setExpanded] = useState("mixzo-2");

  const handleAccordionChange = (panelId) => (event, isExpanded) => {
    setExpanded(isExpanded ? panelId : false);
  };

  const visibleCategories = selectedCategory
    ? categories.filter((cat) => cat.id === selectedCategory)
    : categories;

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1080px",
        mx: "auto !important",
        display: "flex",
        flexDirection: "column",
        gap: { xs: "28px !important", md: "36px !important" },
      }}
    >
      {visibleCategories.map((cat) => (
        <Box
          key={cat.id}
          id={cat.id}
          sx={{
            width: "100%",
            backgroundColor: "#FAF3EE",
            borderRadius: { xs: "20px", md: "26px" },
            p: {
              xs: "20px 16px !important",
              sm: "28px 28px !important",
              md: "36px 40px !important",
            },
            boxSizing: "border-box",
          }}
        >
          {/* CATEGORY TITLE WITH UNDERLINE ACCENT */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              textAlign: "left !important",
              mb: { xs: "20px !important", md: "26px !important" },
            }}
          >
            <Typography
              component="h2"
              sx={{
                fontFamily: "'Cormorant Garamond', serif !important",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: "20px",
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#171313",
                textAlign: "left !important",
                position: "relative",
                display: "inline-block",
                pb: "8px !important",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: "56px",
                  borderBottom: "2px solid #5C1628",
                },
              }}
            >
              {cat.name}
            </Typography>
            
        </Box>

          {/* ACCORDION ITEMS */ }
        < Box
            sx = {{
        display: "flex",
        flexDirection: "column",
        gap: { xs: "12px", md: "14px" },
      }}
          >
      {cat.faqs.map((faq, idx) => {
        const panelId = `${cat.id}-${idx}`;
        const isCurrentExpanded = expanded === panelId;

        return (
          <Accordion
            key={panelId}
            expanded={isCurrentExpanded}
            onChange={handleAccordionChange(panelId)}
            disableGutters
            elevation={0}
            sx={{
              width: "100%",
              borderRadius: isCurrentExpanded
                ? "20px !important"
                : "44px !important",
              backgroundColor: isCurrentExpanded
                ? `${BURGUNDY} !important`
                : "#FFFFFF !important",
              color: isCurrentExpanded ? "#FFFFFF" : "#171313",
              border: "none",
              overflow: "hidden",
              boxShadow: isCurrentExpanded
                ? "0px 10px 26px rgba(82, 16, 33, 0.16)"
                : "0px 2px 10px rgba(82, 16, 33, 0.02)",
              transition:
                "background-color 0.25s ease, border-radius 0.25s ease, box-shadow 0.25s ease",
              "&::before": { display: "none" },
            }}
          >
            <AccordionSummary
              expandIcon={
                isCurrentExpanded ? (
                  <RemoveIcon
                    sx={{
                      fontSize: "18px",
                      color: "#FFFFFF",
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: { xs: "24px", md: "26px" },
                      height: { xs: "24px", md: "26px" },
                      borderRadius: "50%",
                      backgroundColor: BURGUNDY,
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <AddIcon sx={{ fontSize: "15px", color: "#FFFFFF" }} />
                  </Box>
                )
              }
              sx={{
                minHeight: { xs: "52px", md: "58px" },
                px: { xs: "18px !important", sm: "24px !important", md: "28px !important" },
                py: { xs: "6px !important", md: "8px !important" },
                "& .MuiAccordionSummary-content": {
                  my: "6px !important",
                  pr: "12px !important",
                },
                "& .MuiAccordionSummary-expandIconWrapper": {
                  transform: "none !important",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { xs: "13.5px", sm: "14.5px", md: "15.5px" },
                  fontWeight: 400,
                  color: isCurrentExpanded ? "#FFFFFF" : "#171313",
                  lineHeight: "140%",
                  textAlign: "left !important",
                }}
              >
                {idx + 1}. {faq.question}
              </Typography>
            </AccordionSummary>

            <AccordionDetails
              sx={{
                px: { xs: "18px !important", sm: "24px !important", md: "28px !important" },
                pt: "0px !important",
                pb: { xs: "20px !important", md: "24px !important" },
                pl: { xs: "28px !important", sm: "38px !important", md: "44px !important" },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { xs: "13px", sm: "13.5px", md: "14.5px" },
                  fontWeight: 300,
                  color: "rgba(255, 255, 255, 0.85)",
                  lineHeight: "160%",
                  textAlign: "left !important",
                  maxWidth: "780px",
                }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>

          {/* OPTIONAL CATEGORY CTA */ }
  {
    cat.cta && (
      <Box
        sx={{
          mt: "24px !important",
          display: "flex",
          justifyContent: "flex-start",
        }}
      >
        <Button
          component={Link}
          href={cat.cta.href}
          variant="contained"
          disableElevation
          endIcon={<ArrowForwardIcon sx={{ fontSize: "16px !important" }} />}
          sx={{
            height: "44px",
            px: "22px !important",
            borderRadius: "44px",
            backgroundColor: `${BURGUNDY} !important`,
            color: "#FFFFFF !important",
            fontFamily: "'Source Serif 4', serif !important",
            fontSize: "14px",
            fontWeight: 400,
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#3D0A18 !important",
            },
          }}
        >
          {cat.cta.text}
        </Button>
      </Box>
    )
  }

  {/* OPTIONAL CATEGORY NOTE */ }
  {
    cat.note && (
      <Box
        sx={{
          mt: "20px !important",
          px: "18px !important",
          py: "12px !important",
          borderRadius: "14px",
          backgroundColor: "#FFFFFF",
          border: "0.5px solid rgba(82, 16, 33, 0.2)",
          textAlign: "left !important",
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Source Serif 4', serif !important",
            fontSize: "13px",
            color: BURGUNDY,
            fontWeight: 400,
          }}
        >
          {cat.note}
        </Typography>
      </Box>
    )
  }
        </Box >
      ))
}
    </Box >
  );
}