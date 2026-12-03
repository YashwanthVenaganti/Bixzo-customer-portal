"use client";

import React, { useState } from "react";
import { Box, Typography, TextField, Button, MenuItem } from "@mui/material";
import {
  BG,
  fieldStyles,
  labelStyles,
  buttonStyles,
  backButtonStyles,
} from "./checkoutStyles";
import { ArrowIcon } from "./CheckoutIcons";
import { Field } from "./CheckoutShared";

export default function DeliveryDetailsStep({ data = {}, onChange = () => {}, onNext, onBack }) {
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!data.city.trim()) {
      nextErrors.city = "Delivery city is required";
    }

    if (!data.address.trim()) {
      nextErrors.address = "Delivery address is required";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) onNext();
  };

  return (
    <Box
      sx={{
        px: { xs: "12px !important", md: "15px !important" },
        py: "15px !important",
        backgroundColor: BG,
      }}
    >
      <Box
        component="form"
        onSubmit={submit}
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gap: { xs: "14px", md: "10px" },
        }}
      >
        <Box>
          <Typography sx={labelStyles}>Delivery City</Typography>
          <TextField
            select
            fullWidth
            size="small"
            value={data?.city || ""}
            onChange={(e) => onChange("city", e.target.value)}
            sx={fieldStyles}
          >
            {[
              "Hyderabad",
              "Bengaluru",
              "Mumbai",
              "Delhi",
              "Chennai",
              "Pune",
            ].map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </TextField>

          <Box sx={{ mt: { xs: "14px !important", md: "13px !important" } }}>
            <Field
              label="Landmark"
              placeholder="Near Royal Enclave, Opposite City Central Mall..."
              value={data?.landmark || ""}
              onChange={(e) => onChange("landmark", e.target.value)}
            />
          </Box>
        </Box>

        <Box>
          <Typography sx={labelStyles}>Delivery Address</Typography>
          <TextField
            fullWidth
            multiline
            minRows={4}
            placeholder="Start typing"
            value={data?.address || ""}
            onChange={(e) => onChange("address", e.target.value)}
            error={Boolean(errors.address)}
            helperText={errors.address || ""}
            sx={{
              ...fieldStyles,
              "& .MuiOutlinedInput-root": {
                ...fieldStyles["& .MuiOutlinedInput-root"],
                minHeight: { xs: "96px", md: "108px" },
                alignItems: "flex-start",
              },
            }}
          />
        </Box>

        <Field
          label="Apartment / Building / Floor"
          placeholder="Near Royal Enclave, Opposite City Central Mall......."
          value={data?.apartment || ""}
          onChange={(e) => onChange("apartment", e.target.value)}
        />

        <Box
          sx={{
            gridColumn: "1 / -1",
            display: "flex",
            gap: "10px",
            mt: { xs: "6px !important", md: "0px !important" },
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <Button
            type="submit"
            endIcon={<ArrowIcon />}
            sx={{
              ...buttonStyles,
              flex: { xs: 1, sm: "unset" },
              "& .MuiButton-endIcon": { ml: "10px", mr: 0 },
            }}
          >
            Next Step
          </Button>

          <Button
            onClick={onBack}
            sx={{
              ...backButtonStyles,
              flex: { xs: 1, sm: "unset" },
            }}
          >
            Go Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
}