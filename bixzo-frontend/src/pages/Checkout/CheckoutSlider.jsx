"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

export default function CheckoutSlider({
  title,
  description,
  activeStep = 1,
  totalSteps = 5,
}) {
  const progressPercentage = (activeStep / totalSteps) * 100;

  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: "12px !important", md: "11px !important" },
        pt: { xs: "30px !important", sm: "50px !important", md: "80px !important" },
        pb: "12px !important",
        boxSizing: "border-box",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "flex-end" },
          gap: { xs: "8px", md: "12px" },
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "20px", sm: "24px", md: "28px" },
              fontWeight: 300,
              fontStyle: "normal",
              lineHeight: { xs: "115%", md: "100%" },
              letterSpacing: "0%",
              color: "#171313",
              textTransform: "uppercase",
            }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
              mt: "6px !important",
              maxWidth: "450px",
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              fontWeight: 400,
              fontStyle: "normal",
              lineHeight: { xs: "135%", md: "100%" },
              letterSpacing: "0%",
              color: "#999393",
            }}
          >
            {description}
          </Typography>
        </Box>

        <Typography
          sx={{
            flexShrink: 0,
            mb: "1px !important",
            fontFamily: "Delight, sans-serif",
            fontSize: "10px",
            color: "#171313",
            whiteSpace: "nowrap",
            alignSelf: { xs: "flex-end", sm: "auto" },
          }}
        >
          Step {String(activeStep).padStart(2, "0")}/
          {String(totalSteps).padStart(2, "0")}
        </Typography>
      </Box>

      <Box
        sx={{
          mt: { xs: "12px", md: "18px" },
          width: "100%",
          height: "6px",
          backgroundColor: "#F3F1F1",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            width: `${progressPercentage}%`,
            height: "100%",
            backgroundColor: "#650014",
            transition: "width 0.4s ease",
          }}
        />
      </Box>
    </Box>
  );
}