"use client";

import React from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import {
  PRIMARY,
  BG,
  fieldStyles,
  labelStyles,
  buttonStyles,
  backButtonStyles,
} from "./checkoutStyles";
import { ArrowIcon } from "./CheckoutIcons";

export function CheckoutSlider({ activeStep, title, description }) {
  const progressValues = [10, 31, 57, 82, 100];

  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: "12px !important", md: "15px !important" },
        pt: { xs: "20px !important", sm: "28px !important", md: "37px !important" },
        pb: "12px !important",
        boxSizing: "border-box",
        backgroundColor: BG,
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
              mt: "6px",
              maxWidth: "500px",
              fontFamily: "Delight, sans-serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              lineHeight: { xs: "135%", md: "100%" },
              letterSpacing: "0%",
              color: "#0000005E",
            }}
          >
            {description}
          </Typography>
        </Box>

        <Typography
          sx={{
            flexShrink: 0,
            mb: "1px",
            fontFamily: "Delight, sans-serif",
            fontSize: "10px",
            color: "#171313",
            whiteSpace: "nowrap",
            alignSelf: { xs: "flex-end", sm: "auto" },
          }}
        >
          Step {String(activeStep).padStart(2, "0")}/05
        </Typography>
      </Box>

      <Box
        sx={{
          mt: { xs: "12px", md: "18px" },
          width: "100%",
          height: "6px",
          backgroundColor: "#F3F1F1",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            width: `${progressValues[activeStep - 1]}%`,
            height: "100%",
            backgroundColor: PRIMARY,
            transition: "width 0.4s ease",
          }}
        />
      </Box>
    </Box>
  );
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  labelColor = "#171313",
}) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography
        sx={{
          ...labelStyles,
          color: `${labelColor} !important`,
        }}
      >
        {label}
      </Typography>

      <TextField
        fullWidth
        size="small"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        error={Boolean(error)}
        helperText={error || ""}
        sx={fieldStyles}
      />
    </Box>
  );
}

export function StepButtons({ onNext, onBack, nextLabel = "Next Step" }) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: "10px",
        mt: "17px !important",
        flexWrap: "wrap",
        width: { xs: "100%", sm: "auto" },
      }}
    >
      {onNext && (
        <Button
          type="button"
          onClick={onNext}
          endIcon={<ArrowIcon />}
          sx={{
            ...buttonStyles,
            flex: { xs: 1, sm: "unset" },
            "& .MuiButton-endIcon": { ml: "10px", mr: 0 },
          }}
        >
          {nextLabel}
        </Button>
      )}

      {onBack && (
        <Button
          onClick={onBack}
          sx={{
            ...backButtonStyles,
            flex: { xs: 1, sm: "unset" },
          }}
        >
          Go Back
        </Button>
      )}
    </Box>
  );
}

export function formatLocalDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function getMinimumDeliveryDate() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const localToday = formatLocalDate(today);
  const utcToday = new Date().toISOString().slice(0, 10);
  return localToday < utcToday ? utcToday : localToday;
}

export function getDefaultDeliveryDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formattedTomorrow = formatLocalDate(tomorrow);
  const minDate = getMinimumDeliveryDate();
  return formattedTomorrow < minDate ? minDate : formattedTomorrow;
}

export default function CheckoutShared() {
  return null;
}
