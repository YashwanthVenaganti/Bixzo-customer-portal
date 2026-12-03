"use client";

import React, { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { BG, buttonStyles } from "./checkoutStyles";
import { ArrowIcon, InfoIcon } from "./CheckoutIcons";
import { Field, StepButtons } from "./CheckoutShared";

export default function CustomerDetailsStep({ data = {}, onChange = () => { }, onNext }) {
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    const phone = data.phone.replace(/\D/g, "");

    if (!data.fullName.trim()) {
      nextErrors.fullName = "Full name is required";
    }

    if (phone.length !== 10) {
      nextErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      nextErrors.email = "Enter a valid email address";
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
          columnGap: "10px",
          rowGap: { xs: "14px", md: 0 },
        }}
      >
        <Field
          label="Full Name"
          placeholder="ex: john marcus"
          value={data?.fullName || ""}
          onChange={(e) => {
            onChange("fullName", e.target.value);
            setErrors((prev) => ({ ...prev, fullName: "" }));
          }}
          error={errors.fullName}
        />

        <Field
          label="Mobile Number"
          placeholder="ex: +91 900023234"
          value={data?.phone || ""}
          onChange={(e) => {
            onChange("phone", e.target.value);
            setErrors((prev) => ({ ...prev, phone: "" }));
          }}
          error={errors.phone}
        />

        <Field
          label="Email Address"
          placeholder="ex: john123@gmail.com"
          type="email"
          value={data?.email || ""}
          onChange={(e) => {
            onChange("email", e.target.value);
            setErrors((prev) => ({ ...prev, email: "" }));
          }}
          error={errors.email}
        />

        <Box sx={{ gridColumn: "1 / -1" }}>
          <StepButtons onNext={undefined} />
          <Button
            type="submit"
            endIcon={<ArrowIcon />}
            sx={{
              ...buttonStyles,
              width: { xs: "100%", sm: "auto" },
              "& .MuiButton-endIcon": { ml: "10px", mr: 0 },
            }}
          >
            Next Step
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          mt: { xs: "20px !important", md: "28px !important" },
          px: "10px !important",
          py: "12px !important",
          boxSizing: "border-box",
          background: "linear-gradient(90deg, #FFFFFF 40%, rgba(255, 255, 255, 0) 60%)",
          borderRadius: "9px",
          border: "1px solid #F4EEEE",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            mb: { xs: "10px !important", md: "17px !important" },
          }}
        >
          <InfoIcon />
          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif",
              fontSize: "16px",
              fontWeight: 600,
              fontStyle: "normal",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#171313",
            }}
          >
            Quick Tip
          </Typography>
        </Box>

        <Box
          component="ul"
          sx={{
            m: 0,
            pl: 0,
            listStylePosition: "inside",
            color: "#171313",
            fontFamily: "'Source Serif 4', serif",
            fontWeight: 300,
            fontStyle: "normal",
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "0%",
          }}
        >
          <Box component="li" sx={{ mb: "7px !important", mt: "7px !important" }}>
            Your order confirmation and PDF invoice will be sent to this email
            address.
          </Box>

          <Box component="li" sx={{ mb: "7px !important", mt: "7px !important" }}>
            For logged-in customers, automatically populate their registered
            details.
          </Box>

          <Box component="li" sx={{ mt: "7px !important" }}>
            Allow customers to edit their details if required.
          </Box>
        </Box>
      </Box>
    </Box>
  );
}