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
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import EnquiryHero from "./EnquiryHero";
import CartStatusSnackbar from "@/components/CartStatusSnackbar";
import {
  buildEnquiryPayload,
  communicationService,
  extractEnquiryErrorMessage,
  validateEnquiryPayload,
} from "@/api/communicationService";

const burgundy = "#4F1524";

const OCCASION_TYPES = [
  "Office Meetings",
  "Corporate Gifting",
  "Birthday Celebrations",
  "Kids Parties",
  "Festivals",
  "Return Gifts",
  "Client Gifting",
  "Employee Gifting",
  "Personal Gifting",
  "Daily Office Snacks",
  "Other",
];

const getFieldStyle = (hasValue) => ({
  width: "100%",
  "& .MuiOutlinedInput-root": {
    width: "100%",
    height: { xs: "50px", sm: "54px", md: "58px" },
    borderRadius: "8px",
    backgroundColor: "#FFFFFF",
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
    boxShadow: hasValue ? "0px 4px 25px 0px #FFE1E1" : "none",
    transition: "box-shadow 0.25s ease, border-color 0.25s ease",
    "& fieldset": {
      border: hasValue
        ? "0.5px solid transparent !important"
        : "0.5px solid #A7A7A7 !important",
      borderRadius: "8px",
    },
    "&:hover": {
      boxShadow: "0px 4px 25px 0px #FFE1E1",
      "& fieldset": {
        border: "0.5px solid transparent !important",
      },
    },
    "&.Mui-focused": {
      boxShadow: "0px 4px 25px 0px #FFE1E1",
      "& fieldset": {
        border: "0.5px solid transparent !important",
      },
    },
  },
  "& .MuiOutlinedInput-input": {
    height: "100%",
    boxSizing: "border-box !important",
    paddingLeft: "20px !important",
    paddingRight: "20px !important",
    paddingTop: { xs: "14px !important", md: "16px !important" },
    paddingBottom: { xs: "14px !important", md: "16px !important" },
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
    color: "#171313",
    textAlign: "left !important",
    direction: "ltr !important",
  },
  "& .MuiOutlinedInput-input::placeholder": {
    color: "#BDBDBD",
    opacity: "1 !important",
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
    textAlign: "left !important",
    direction: "ltr !important",
  },
});

const labelStyle = {
  fontFamily: "'Source Serif 4', serif !important",
  fontSize: {
    xs: "14px",
    sm: "15px",
    md: "16px",
  },
  fontWeight: 400,
  fontStyle: "normal",
  color: "#171313",
  lineHeight: "120%",
  letterSpacing: "0%",
  textAlign: "left !important",
  mb: { xs: "8px !important", md: "10px !important" },
};

function CircularSelectIcon(props) {
  return (
    <Box
      {...props}
      sx={{
        ...props.sx,
        width: "24px !important",
        height: "24px !important",
        minWidth: "24px !important",
        borderRadius: "50%",
        backgroundColor: burgundy,
        color: "#FFFFFF !important",
        display: "flex !important",
        alignItems: "center",
        justifyContent: "center",
        right: "16px !important",
        top: "calc(50% - 12px) !important",
        pointerEvents: "none",
      }}
    >
      <KeyboardArrowDownIcon sx={{ fontSize: "16px", color: "#FFFFFF" }} />
    </Box>
  );
}

function FormField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  required = false,
}) {
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Typography sx={labelStyle}>{label}</Typography>
      <TextField
        fullWidth
        required={required}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        sx={getFieldStyle(Boolean(String(value).trim()))}
      />
    </Box>
  );
}

export default function EnquiryFormPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    occasion: "Office Meetings",
    email: "",
    budget: "",
    organization: "",
    message: "",
    agreed: false,
  });
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({
    open: false,
    type: "error",
    message: "",
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleClosePopup = (_, reason) => {
    if (reason === "clickaway") return;
    setPopup((prev) => ({ ...prev, open: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const requestBody = buildEnquiryPayload({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      subject: formData.occasion,
      message: formData.message,
      extraDetails: [
        formData.organization?.trim() &&
          `Organization: ${formData.organization.trim()}`,
        formData.budget?.trim() && `Budget: ${formData.budget.trim()}`,
      ],
    });

    const validationError = validateEnquiryPayload(requestBody);
    if (validationError) {
      setPopup({ open: true, type: "error", message: validationError });
      return;
    }

    setLoading(true);
    try {
      await communicationService.submitEnquiry(requestBody);
      setFormData({
        fullName: "",
        phone: "",
        occasion: "Office Meetings",
        email: "",
        budget: "",
        organization: "",
        message: "",
        agreed: false,
      });
      router.push("/enquiry-success");
    } catch (err) {
      setPopup({
        open: true,
        type: "error",
        message: extractEnquiryErrorMessage(
          err,
          "Something went wrong. Please try again."
        ),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <EnquiryHero />

      <Box
        component="section"
        sx={{
          width: "100%",
          backgroundColor: "#FDF6F0 !important",
          py: {
            xs: "40px !important",
            sm: "56px !important",
            md: "68px !important",
          },
          px: {
            xs: "16px !important",
            sm: "28px !important",
            md: "48px !important",
          },
          boxSizing: "border-box",
          fontFamily: "'Source Serif 4', serif !important",
        }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{
            width: "100%",
            maxWidth: "1310px",
            mx: "auto !important",
            textAlign: "left !important",
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "18px",
                sm: "20px",
                md: "22px",
              },
              fontWeight: 400,
              color: "#171313",
              lineHeight: "120%",
              textAlign: "left !important",
              mb: { xs: "24px !important", md: "32px !important" },
            }}
          >
            Order Details
          </Typography>

          <Box
            sx={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "repeat(2, minmax(0, 1fr))",
              },
              columnGap: { xs: "16px", md: "24px" },
              rowGap: { xs: "20px", sm: "24px", md: "28px" },
            }}
          >
            <FormField
              label="Full Name*"
              placeholder="Enter your full name"
              required
              value={formData.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
            />

            <FormField
              label="Phone Number*"
              placeholder="ex: +91 800023423"
              required
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
            />

            <Box sx={{ width: "100%", minWidth: 0 }}>
              <Typography sx={labelStyle}>Occasion Type</Typography>
              <Select
                fullWidth
                value={formData.occasion}
                onChange={(e) => updateField("occasion", e.target.value)}
                IconComponent={CircularSelectIcon}
                MenuProps={{
                  disableScrollLock: true,
                  PaperProps: {
                    sx: {
                      mt: "10px !important",
                      borderRadius: "12px",
                      border: "0.5px solid #E5D4D7",
                      boxShadow: "0px 8px 24px rgba(79, 21, 36, 0.12)",
                      "& .MuiList-root": {
                        padding: "8px 0 !important",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      },
                    },
                  },
                }}
                sx={{
                  width: "100%",
                  height: { xs: "50px", sm: "54px", md: "58px" },
                  borderRadius: "8px",
                  backgroundColor: "#FFFFFF",
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
                  color: "#171313",
                  transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                  "& .MuiSelect-select": {
                    fontFamily: "'Source Serif 4', serif !important",
                    paddingLeft: "20px !important",
                    paddingRight: "48px !important",
                    paddingTop: { xs: "14px !important", md: "16px !important" },
                    paddingBottom: { xs: "14px !important", md: "16px !important" },
                    textAlign: "left !important",
                    display: "flex",
                    alignItems: "center",
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "0.5px solid #A7A7A7 !important",
                    borderRadius: "8px",
                  },
                  "&:hover": {
                    boxShadow: "0px 4px 25px 0px #FFE1E1",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "0.5px solid transparent !important",
                    },
                  },
                  "&.Mui-focused": {
                    boxShadow: "0px 4px 25px 0px #FFE1E1",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "0.5px solid transparent !important",
                    },
                  },
                }}
              >
                {OCCASION_TYPES.map((type) => (
                  <MenuItem
                    key={type}
                    value={type}
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: "14.5px",
                      ml: "20px !important",
                      mr: "12px !important",
                      px: "14px !important",
                      py: "10px !important",
                      borderRadius: "8px",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        backgroundColor: "#FDF6F0",
                      },
                      "&.Mui-selected": {
                        backgroundColor: "#4F1524 !important",
                        color: "#FFFFFF !important",
                        "&:hover": {
                          backgroundColor: "#65192D !important",
                        },
                      },
                    }}
                  >
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </Box>

            <FormField
              label="Email Address"
              type="email"
              placeholder="ex: reddy124@gmail.com"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
            />

            <FormField
              label="Budget Per Box"
              placeholder="Manual"
              value={formData.budget}
              onChange={(e) => updateField("budget", e.target.value)}
            />

            <FormField
              label="Organisation Name"
              placeholder="ex: ABCCD"
              value={formData.organization}
              onChange={(e) => updateField("organization", e.target.value)}
            />

            <Box sx={{ gridColumn: { xs: "1", md: "1 / -1" }, width: "100%" }}>
              <Typography sx={labelStyle}>
                Additional Requirements / Message
              </Typography>

              <TextField
                fullWidth
                multiline
                minRows={2}
                placeholder="Start typing..."
                value={formData.message}
                onChange={(e) => updateField("message", e.target.value)}
                sx={{
                  width: "100%",
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "#FFFFFF",
                    borderRadius: "8px",
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
                    padding: "0px !important",
                    boxShadow: formData.message.trim()
                      ? "0px 4px 25px 0px #FFE1E1"
                      : "none",
                    transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                    "& fieldset": {
                      border: formData.message.trim()
                        ? "0.5px solid transparent !important"
                        : "0.5px solid #A7A7A7 !important",
                      borderRadius: "8px",
                    },
                    "&:hover": {
                      boxShadow: "0px 4px 25px 0px #FFE1E1",
                      "& fieldset": {
                        border: "0.5px solid transparent !important",
                      },
                    },
                    "&.Mui-focused": {
                      boxShadow: "0px 4px 25px 0px #FFE1E1",
                      "& fieldset": {
                        border: "0.5px solid transparent !important",
                      },
                    },
                  },
                  "& .MuiOutlinedInput-input, & .MuiInputBase-inputMultiline": {
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
                    color: "#171313",
                    marginLeft: "0px !important",
                    paddingTop: { xs: "16px !important", md: "20px !important" },
                    paddingBottom: { xs: "16px !important", md: "20px !important" },
                    paddingLeft: "20px !important",
                    paddingRight: "20px !important",
                    boxSizing: "border-box !important",
                    textAlign: "left !important",
                    direction: "ltr !important",
                  },
                  "& .MuiOutlinedInput-input::placeholder, & .MuiInputBase-inputMultiline::placeholder": {
                    color: "#BDBDBD",
                    opacity: "1 !important",
                    fontFamily: "'Source Serif 4', serif !important",
                    textAlign: "left !important",
                    direction: "ltr !important",
                  },
                }}
              />
            </Box>
          </Box>

          <Box
            sx={{
              mt: { xs: "20px !important", md: "24px !important" },
              mb: { xs: "20px !important", md: "24px !important" },
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.agreed}
                  onChange={(e) => updateField("agreed", e.target.checked)}
                  sx={{
                    padding: "0px 10px 0px 0px !important",
                    color: "#555555",
                    "& .MuiSvgIcon-root": {
                      fontSize: { xs: "20px", md: "22px" },
                      borderRadius: "4px",
                    },
                    "&.Mui-checked": {
                      color: burgundy,
                    },
                  }}
                />
              }
              label="I agree to be contacted by BIXZO regarding my enquiry"
              sx={{
                m: "0px !important",
                alignItems: "center",
                "& .MuiFormControlLabel-label": {
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
                  fontWeight: 400,
                  color: "#292323",
                  lineHeight: "120%",
                },
              }}
            />
          </Box>

          <Button
            type="submit"
            variant="contained"
            disabled={loading || !formData.agreed}
            sx={{
              width: { xs: "100%", sm: "210px", md: "224px" },
              height: { xs: "48px", md: "54px" },
              backgroundColor: burgundy,
              color: "#FFFFFF",
              borderRadius: "44px",
              px: "26px !important",
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: { xs: "15px", md: "16px" },
              fontWeight: 400,
              textTransform: "none",
              boxShadow: "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "space-between",
              transition: "all 0.25s ease",
              "&:hover": {
                backgroundColor: "#6B192E",
                boxShadow: "0px 6px 20px rgba(79, 21, 36, 0.22)",
              },
              "&.Mui-disabled": {
                backgroundColor: "#B99BA1",
                color: "#FFFFFF",
              },
            }}
          >
            <Box component="span">Submit Enquiry</Box>
            <Box component="span" sx={{ fontSize: "18px", lineHeight: 1 }}>
              →
            </Box>
          </Button>
        </Box>
      </Box>

      <CartStatusSnackbar
        popup={popup}
        onClose={handleClosePopup}
        fallbackRedirect="/enquiry"
      />
    </>
  );
}