"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Button,
  Grid,
  Alert,
  CircularProgress,
  InputLabel,
} from "@mui/material";
import { SendIcon, CheckCircleOutlineIcon } from "./ContactIcons";

const ENQUIRY_TYPES = [
  "Order Support",
  "MIXZO",
  "Corporate & Bulk Orders",
  "Customization",
  "Delivery",
  "General Enquiry",
];

export default function ContactEnquiryForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    enquiryType: "General Enquiry",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.fullName.trim() ||
      !formData.phoneNumber.trim() ||
      !formData.emailAddress.trim() ||
      !formData.message.trim()
    ) {
      setErrorMsg("Please fill in all required fields to submit your enquiry.");
      return;
    }

    setLoading(true);
    // Simulate submission delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        fullName: "",
        phoneNumber: "",
        emailAddress: "",
        enquiryType: "General Enquiry",
        message: "",
      });
    }, 900);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        borderRadius: "18px",
        p: {
          xs: "24px !important",
          sm: "32px !important",
          md: "40px !important",
        },
        border: "1px solid #F0D5D8",
        boxShadow: "0 6px 24px rgba(53, 0, 6, 0.06)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Eyebrow */}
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
        Enquiry Form
      </Typography>

      {/* Form Heading (Exact user value) */}
      <Typography
        variant="h2"
        sx={{
          fontFamily: "Alga, serif",
          fontSize: { xs: "24px", sm: "30px", md: "34px" },
          fontWeight: 400,
          color: "#350006",
          lineHeight: 1.25,
          mb: "10px !important",
        }}
      >
        Have Something Specific in Mind?
      </Typography>

      {/* Form Subheading (Exact user value) */}
      <Typography
        sx={{
          fontFamily: "Delight, sans-serif",
          fontSize: { xs: "13.5px", sm: "14.5px" },
          color: "#666",
          lineHeight: 1.6,
          mb: "24px !important",
        }}
      >
        Whether you&apos;re looking for help with an order, planning a
        celebration or arranging corporate gifting, tell us a little about what
        you need. Our team will get back to you.
      </Typography>

      {/* Success Banner */}
      {submitted && (
        <Alert
          icon={<CheckCircleOutlineIcon fontSize="inherit" />}
          severity="success"
          onClose={() => setSubmitted(false)}
          sx={{
            mb: "24px !important",
            backgroundColor: "#E8F5E9",
            color: "#1B5E20",
            fontFamily: "Delight, sans-serif",
            fontSize: "13.5px",
            borderRadius: "10px",
          }}
        >
          <strong>Enquiry received!</strong> Thank you for reaching out. A BIXZO
          concierge specialist will respond within 2 to 4 business hours.
        </Alert>
      )}

      {/* Error Alert */}
      {errorMsg && (
        <Alert
          severity="error"
          onClose={() => setErrorMsg("")}
          sx={{
            mb: "20px !important",
            fontFamily: "Delight, sans-serif",
            fontSize: "13px",
            borderRadius: "10px",
          }}
        >
          {errorMsg}
        </Alert>
      )}

      {/* Form Component */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: "18px !important", sm: "20px !important" },
          flexGrow: 1,
        }}
      >
        {/* Full Name */}
        <TextField
          label="Full Name *"
          variant="outlined"
          placeholder="e.g. Rahul Sharma"
          value={formData.fullName}
          onChange={handleChange("fullName")}
          fullWidth
          size="medium"
          InputLabelProps={{
            sx: { fontFamily: "Delight, sans-serif", fontSize: "14px" },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              fontFamily: "Delight, sans-serif",
              fontSize: "14px",
              backgroundColor: "#FAFAF8",
              "&:hover fieldset": { borderColor: "#7A1626" },
              "&.Mui-focused fieldset": { borderColor: "#550011" },
            },
          }}
        />

        {/* Phone & Email Row: Grid size={{ xs: 12, md: 6 }} */}
        <Grid container spacing={{ xs: 2, sm: 2.5 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Phone Number *"
              variant="outlined"
              placeholder="+91 98765 43210"
              value={formData.phoneNumber}
              onChange={handleChange("phoneNumber")}
              fullWidth
              InputLabelProps={{
                sx: { fontFamily: "Delight, sans-serif", fontSize: "14px" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "14px",
                  backgroundColor: "#FAFAF8",
                  "&:hover fieldset": { borderColor: "#7A1626" },
                  "&.Mui-focused fieldset": { borderColor: "#550011" },
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Email Address *"
              type="email"
              variant="outlined"
              placeholder="rahul@example.com"
              value={formData.emailAddress}
              onChange={handleChange("emailAddress")}
              fullWidth
              InputLabelProps={{
                sx: { fontFamily: "Delight, sans-serif", fontSize: "14px" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "14px",
                  backgroundColor: "#FAFAF8",
                  "&:hover fieldset": { borderColor: "#7A1626" },
                  "&.Mui-focused fieldset": { borderColor: "#550011" },
                },
              }}
            />
          </Grid>
        </Grid>

        {/* Enquiry Type */}
        <FormControl fullWidth variant="outlined">
          <InputLabel
            id="enquiry-type-label"
            sx={{ fontFamily: "Delight, sans-serif", fontSize: "14px" }}
          >
            Enquiry Type *
          </InputLabel>
          <Select
            labelId="enquiry-type-label"
            label="Enquiry Type *"
            value={formData.enquiryType}
            onChange={handleChange("enquiryType")}
            sx={{
              borderRadius: "10px",
              fontFamily: "Delight, sans-serif",
              fontSize: "14px",
              backgroundColor: "#FAFAF8",
            }}
          >
            {ENQUIRY_TYPES.map((type) => (
              <MenuItem
                key={type}
                value={type}
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "14px",
                  py: "10px !important",
                }}
              >
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Message */}
        <TextField
          label="Message *"
          variant="outlined"
          placeholder="Tell us about your event date, box quantities, dietary preferences, or specific question..."
          value={formData.message}
          onChange={handleChange("message")}
          multiline
          rows={4}
          fullWidth
          InputLabelProps={{
            sx: { fontFamily: "Delight, sans-serif", fontSize: "14px" },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              fontFamily: "Delight, sans-serif",
              fontSize: "14px",
              backgroundColor: "#FAFAF8",
              "&:hover fieldset": { borderColor: "#7A1626" },
              "&.Mui-focused fieldset": { borderColor: "#550011" },
            },
          }}
        />

        {/* CTA Button: Send an Enquiry */}
        <Button
          type="submit"
          variant="contained"
          disabled={loading}
          endIcon={
            loading ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              <SendIcon sx={{ fontSize: 18 }} />
            )
          }
          sx={{
            mt: "8px !important",
            backgroundColor: "#550011",
            color: "#FFFFFF",
            fontFamily: "Delight, sans-serif",
            fontWeight: 700,
            fontSize: "14.5px",
            py: "14px !important",
            borderRadius: "10px",
            textTransform: "none",
            boxShadow: "0 4px 14px rgba(85, 0, 17, 0.25)",
            "&:hover": {
              backgroundColor: "#350006",
            },
          }}
        >
          {loading ? "Submitting..." : "Send an Enquiry"}
        </Button>
      </Box>
    </Box>
  );
}
