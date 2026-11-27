"use client";

import React, { useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Select,
  MenuItem,
} from "@mui/material";

const burgundy = "#4F1524";

const fieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "4px",
    backgroundColor: "#FFFFFF",
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: { xs: "12px", md: "14px" },
    height: { xs: "36px", md: "38px" },
    "& fieldset": {
      border: "0.5px solid #A7A7A7",
    },
    "&:hover fieldset": {
      border: "0.5px solid #A7A7A7",
    },
    "&.Mui-focused fieldset": {
      border: `0.5px solid ${burgundy}`,
    },
  },
  "& .MuiInputBase-input": {
    padding: { xs: "7px 9px !important", md: "9px 10px !important" },
    fontFamily: "'Source Serif 4', serif !important",
  },
  "& .MuiInputBase-input::placeholder": {
    color: "#B8B8B8",
    opacity: 1,
    fontFamily: "'Source Serif 4', serif !important",
  },
};

const labelStyle = {
  fontFamily: "'Source Serif 4', serif !important",
  fontSize: {
    xs: "13px",
    sm: "14px",
    md: "16px",
  },
  fontWeight: 400,
  fontStyle: "normal",
  color: "#171313",
  lineHeight: "100%",
  letterSpacing: "0%",
  mb: { xs: "5px !important", md: "6px !important" },
};

function FormField({ label, placeholder, type = "text", value, onChange }) {
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Typography sx={labelStyle}>{label}</Typography>
      <TextField
        fullWidth
        size="small"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        sx={fieldStyle}
      />
    </Box>
  );
}

function SectionHeader({ title }) {
  return (
    <Box
      sx={{
        backgroundColor: burgundy,
        minHeight: { xs: "36px", md: "40px" },
        px: { xs: "12px !important", md: "16px !important" },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: { xs: "16px 16px 0 0", md: "24px 24px 0 0" },
      }}
    >
      <Typography
        sx={{
          fontFamily: "'Cormorant Garamond', serif !important",
          fontSize: {
            xs: "16px",
            sm: "17px",
            md: "18px",
          },
          fontWeight: 500,
          fontStyle: "normal",
          color: "#FFFFFF",
          lineHeight: "100%",
          letterSpacing: "0%",
          textTransform: "uppercase",
        }}
      >
        {title}
      </Typography>

      <Box
        sx={{
          width: { xs: "14px", md: "16px" },
          height: { xs: "14px", md: "16px" },
          borderRadius: "50%",
          backgroundColor: "#FFFFFF",
          color: burgundy,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "'Source Serif 4', serif !important",
          fontSize: "11px",
          fontWeight: 700,
        }}
      >
        +
      </Box>
    </Box>
  );
}

function SaveButton() {
  return (
    <Button
      type="button"
      variant="contained"
      sx={{
        width: { xs: "100%", sm: "140px", md: "148px" },
        height: { xs: "40px", sm: "44px", md: "48px" },
        minWidth: { xs: "100%", sm: "140px", md: "148px" },
        backgroundColor: "#550011",
        color: "#FFFFFF",
        borderRadius: "44px",
        textTransform: "none",
        fontFamily: "'Cormorant Garamond', serif !important",
        fontSize: { xs: "15px", sm: "16px", md: "18px" },
        fontWeight: 500,
        boxShadow: "none",
        "&:hover": {
          backgroundColor: "#6E0016",
          boxShadow: "none",
        },
      }}
    >
      Save Details
    </Button>
  );
}

export default function Enquiry() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    phone: "",
    email: "",
    deliveryCity: "Hyderabad",
    message: "",
    agreed: false,
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const checkboxStyle = {
    width: { xs: "26px", sm: "30px", md: "33px" },
    height: { xs: "26px", sm: "30px", md: "33px" },
    padding: "2px !important",
    color: "#C0C0C0",
    "& .MuiSvgIcon-root": {
      fontSize: { xs: "24px", sm: "28px", md: "33px" },
    },
    "&.Mui-checked": {
      color: burgundy,
    },
  };

  const optionLabelStyle = {
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: {
      xs: "13px",
      sm: "14px",
      md: "16px",
    },
    fontWeight: 400,
    fontStyle: "normal",
    color: "#555555",
    lineHeight: "100%",
    letterSpacing: "0%",
    mr: "0px !important",
    ml: "0px !important",
    "& .MuiFormControlLabel-label": {
      fontFamily: "'Source Serif 4', serif !important",
      fontSize: {
        xs: "13px",
        sm: "14px",
        md: "16px",
      },
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enquiry submitted:", formData);
    router.push("/enquiry-success");
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1400px",
        mx: "auto !important",
        px: { xs: "12px !important", sm: "20px !important", md: "20px !important" },
        py: { xs: "12px !important", md: "10px !important" },
        fontFamily: "'Source Serif 4', serif !important",
        mb: "50px !important",
      }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        {/* BANNER SECTION */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: {
              xs: "105px",
              sm: "115px",
              md: "125px",
            },
            borderRadius: "10px",
            overflow: "hidden",
            mb: { xs: "14px !important", md: "18px !important" },
            backgroundColor: "#FFF7F8",
            mt: {
              xs: "100px !important",
              sm: "80px !important",
              md: "100px !important",
            },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: "10px !important",
          }}
        >
          {/* SUBTITLE */}
          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "13px",
                sm: "14px",
                md: "15px",
              },
              fontWeight: 400,
              fontStyle: "normal",
              color: "#550011",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              mb: "10px !important",
            }}
          >
            Get In Touch With Us
          </Typography>

          {/* MAIN HEADING */}
          <Typography
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: {
                xs: "26px",
                sm: "34px",
                md: "40px",
                lg: "44px",
              },
              fontWeight: 500,
              fontStyle: "normal",
              color: "#000000",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              textTransform: "uppercase",
              whiteSpace: { xs: "normal", lg: "nowrap" },
            }}
          >
            PLANNING SOMETHING SPECIAL?
          </Typography>
        </Box>

        {/* PERSONAL DETAILS + DELIVERY CITY */}
        <Box
          sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: { xs: "16px", md: "24px" },
            boxShadow: "0px 2px 12px rgba(0,0,0,0.04)",
            mb: { xs: "16px !important", md: "20px !important" },
            mt: "50px !important",
            overflow: "hidden",
          }}
        >
          <SectionHeader title="Personal Details" />

          <Box
            sx={{
              p: { xs: "14px !important", sm: "18px !important", md: "22px !important" },
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              columnGap: { xs: "12px", md: "18px" },
              rowGap: { xs: "14px", md: "16px" },
            }}
          >
            <FormField
              label="Full Name*"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
            />

            <FormField
              label="Organization Name (Optional)"
              placeholder="Enter organization name"
              value={formData.organization}
              onChange={(e) => updateField("organization", e.target.value)}
            />

            <FormField
              label="Phone Number*"
              placeholder="Ex: +91 9876543210"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
            />

            <FormField
              label="Email Address"
              placeholder="Ex: name@gmail.com"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
            />

            {/* DELIVERY CITY */}
            <Box sx={{ width: "100%", minWidth: 0 }}>
              <Typography sx={labelStyle}>Delivery City</Typography>

              <Select
                fullWidth
                size="small"
                value={formData.deliveryCity}
                onChange={(e) => updateField("deliveryCity", e.target.value)}
                sx={{
                  height: { xs: "36px", md: "38px" },
                  borderRadius: "4px",
                  backgroundColor: "#FFFFFF",
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { xs: "12px", md: "14px" },
                  "& .MuiSelect-select": {
                    fontFamily: "'Source Serif 4', serif !important",
                    padding: { xs: "7px 9px !important", md: "9px 10px !important" },
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "0.5px solid #A7A7A7",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    border: "0.5px solid #A7A7A7",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    border: `0.5px solid ${burgundy}`,
                  },
                }}
              >
                <MenuItem
                  value="Hyderabad"
                  sx={{ fontFamily: "'Source Serif 4', serif !important" }}
                >
                  Hyderabad
                </MenuItem>
                <MenuItem
                  value="Bengaluru"
                  sx={{ fontFamily: "'Source Serif 4', serif !important" }}
                >
                  Bengaluru
                </MenuItem>
              </Select>
            </Box>

            {/* ADDITIONAL MESSAGE */}
            <Box sx={{ gridColumn: { xs: "1", sm: "1 / -1" } }}>
              <Typography sx={labelStyle}>
                Additional Requirements / Message
              </Typography>

              <TextField
                fullWidth
                multiline
                minRows={3}
                placeholder="Start typing..."
                value={formData.message}
                onChange={(e) => updateField("message", e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "#F7F7F7",
                    borderRadius: "5px",
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: { xs: "12px", md: "14px" },
                    "& fieldset": {
                      borderColor: "transparent",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: burgundy,
                    },
                  },
                  "& .MuiInputBase-input": {
                    fontFamily: "'Source Serif 4', serif !important",
                  },
                  "& .MuiInputBase-input::placeholder": {
                    fontFamily: "'Source Serif 4', serif !important",
                  },
                }}
              />
            </Box>

            
          </Box>
        </Box>

        {/* TERMS AND SUBMIT */}
        <Box sx={{ mb: { xs: "14px !important", md: "14px !important" } }}>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={formData.agreed}
                onChange={(e) => updateField("agreed", e.target.checked)}
                sx={checkboxStyle}
              />
            }
            label="I agree to be contacted by BIXZO regarding my enquiry."
            sx={optionLabelStyle}
          />
        </Box>

        <Button
          type="submit"
          variant="contained"
          disabled={!formData.agreed}
          sx={{
            width: { xs: "100%", sm: "auto" },
            height: { xs: "44px", md: "46px" },
            backgroundColor: burgundy,
            color: "#FFFFFF",
            borderRadius: "44px",
            px: { xs: "22px !important", md: "26px !important" },
            py: { xs: "8px !important", md: "8px !important" },
            fontFamily: "'Cormorant Garamond', serif !important",
            fontSize: { xs: "16px", md: "18px" },
            fontWeight: 500,
            textTransform: "none",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#760018",
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              backgroundColor: "#B99BA1",
              color: "#FFFFFF",
            },
          }}
        >
          Submit Enquiry&nbsp; →
        </Button>
      </Box>
    </Box>
  );
}