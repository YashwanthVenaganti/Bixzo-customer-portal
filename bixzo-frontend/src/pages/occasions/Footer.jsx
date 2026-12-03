"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  Checkbox,
  FormControlLabel,
  Alert,
  CircularProgress,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { CheckCircleOutlineIcon } from "@/components/Contact/ContactIcons";
import {
  buildEnquiryPayload,
  communicationService,
  extractEnquiryErrorMessage,
  validateEnquiryPayload,
} from "@/api/communicationService";

const burgundy = "#4F1524";

const ENQUIRY_TYPES = [
  "Office Meetings",
  "Corporate Events",
  "Birthday Celebrations",
  "Kids Parties",
  "Festivals",
  "Corporate & Bulk Orders",
  "General Enquiry",
];

const getFieldStyle = (hasValue) => ({
  width: "100% !important",
  display: "block",
  "& .MuiFormControl-root": {
    width: "100% !important",
  },
  "& .MuiOutlinedInput-root": {
    width: "100% !important",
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
  "& .MuiInputBase-input": {
    width: "100% !important",
    height: "100%",
    boxSizing: "border-box",
    padding: { xs: "14px 16px !important", md: "16px 20px !important" },
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
    color: "#171313",
    textAlign: "left !important",
  },
  "& .MuiInputBase-input::placeholder": {
    color: "#BDBDBD",
    opacity: 1,
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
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

export default function OccasionEnquiryFooter({
  occasionType = "Office Meetings",
  onOccasionChange,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    enquiryType: occasionType || "Office Meetings",
    emailAddress: "",
    message: "",
    agreed: false,
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (occasionType) {
      setFormData((prev) =>
        prev.enquiryType === occasionType
          ? prev
          : { ...prev, enquiryType: occasionType }
      );
    }
  }, [occasionType]);

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setFormData((prev) => ({
      ...prev,
      [field]: val,
    }));
    if (field === "enquiryType" && typeof onOccasionChange === "function") {
      onOccasionChange(val);
    }
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg("");

    const requestBody = buildEnquiryPayload({
      fullName: formData.fullName,
      email: formData.emailAddress,
      phone: formData.phoneNumber,
      subject: formData.enquiryType,
      message: formData.message,
    });

    const validationError = validateEnquiryPayload(requestBody);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setLoading(true);
    try {
      await communicationService.submitEnquiry(requestBody);
      setSubmitted(true);
      setFormData((prev) => ({
        fullName: "",
        phoneNumber: "",
        enquiryType: prev.enquiryType,
        emailAddress: "",
        message: "",
        agreed: false,
      }));
    } catch (err) {
      setErrorMsg(
        extractEnquiryErrorMessage(
          err,
          "Something went wrong. Please try again."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        width: "100% !important",
        minWidth: "100% !important",
        maxWidth: "none !important",
        display: "block",
        background: "#FDF6F06B",
        backgroundColor: "#FDF6F06B",
        py: {
          xs: "40px !important",
          sm: "56px !important",
          md: "72px !important",
        },
        px: {
          xs: "16px !important",
          sm: "24px !important",
          md: "32px !important",
        },
        boxSizing: "border-box",
        fontFamily: "'Source Serif 4', serif !important",
      }}
    >
      <Box
        sx={{
          width: "100% !important",
          maxWidth: "100% !important",
          boxSizing: "border-box",
        }}
      >
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          alignItems="center"
          sx={{
            width: "100% !important",
            mb: {
              xs: "32px !important",
              sm: "40px !important",
              md: "48px !important",
            },
          }}
        >
          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{ textAlign: "left !important" }}
          >
            <Typography
              component="h2"
              sx={{
                fontFamily: "'Cormorant Garamond', Alga, serif !important",
                fontSize: {
                  xs: "26px",
                  sm: "34px",
                  md: "40px",
                  lg: "44px",
                },
                fontWeight: 400,
                color: "#171313",
                lineHeight: "112%",
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                textAlign: "left !important",
              }}
            >
              HAVE SOMETHING
              <br />
              SPECIFIC IN MIND?
            </Typography>
          </Grid>

          <Grid
            size={{ xs: 12, md: 7 }}
            sx={{ textAlign: "left !important" }}
          >
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: { xs: "13.5px", sm: "14.5px", md: "15.5px" },
                fontWeight: 300,
                color: "#292323",
                lineHeight: "155%",
                maxWidth: "540px",
                textAlign: "left !important",
              }}
            >
              Whether you&apos;re looking for help with an order, planning a
              celebration or arranging corporate gifting, tell us a little about
              what you need.
            </Typography>
          </Grid>
        </Grid>

        {submitted && (
          <Alert
            icon={<CheckCircleOutlineIcon fontSize="inherit" />}
            severity="success"
            onClose={() => setSubmitted(false)}
            sx={{
              width: "100% !important",
              mb: "24px !important",
              backgroundColor: "#E8F5E9",
              color: "#1B5E20",
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: "14px",
              borderRadius: "10px",
              textAlign: "left !important",
            }}
          >
            <strong>Enquiry received!</strong> Thank you for reaching out. A
            BIXZO concierge specialist will respond within 2 to 4 business
            hours.
          </Alert>
        )}

        {errorMsg && (
          <Alert
            severity="error"
            onClose={() => setErrorMsg("")}
            sx={{
              width: "100% !important",
              mb: "20px !important",
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: "13.5px",
              borderRadius: "10px",
              textAlign: "left !important",
            }}
          >
            {errorMsg}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{
            width: "100% !important",
            textAlign: "left !important",
          }}
        >
          <Grid
            container
            columnSpacing={{ xs: 2, md: 3 }}
            rowSpacing={{ xs: 2.5, sm: 3, md: 3.5 }}
            sx={{ width: "100% !important" }}
          >
            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{ width: "100%", minWidth: 0 }}
            >
              <Typography sx={labelStyle}>Full Name*</Typography>
              <TextField
                fullWidth
                required
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange("fullName")}
                sx={getFieldStyle(Boolean(formData.fullName.trim()))}
              />
            </Grid>

            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{ width: "100%", minWidth: 0 }}
            >
              <Typography sx={labelStyle}>Phone Number*</Typography>
              <TextField
                fullWidth
                required
                placeholder="ex: +91 800023423"
                value={formData.phoneNumber}
                onChange={handleChange("phoneNumber")}
                sx={getFieldStyle(Boolean(formData.phoneNumber.trim()))}
              />
            </Grid>

            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{ width: "100%", minWidth: 0 }}
            >
              <Typography sx={labelStyle}>Occasion / Enquiry Type</Typography>
              <Select
                fullWidth
                value={formData.enquiryType}
                onChange={handleChange("enquiryType")}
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
                  width: "100% !important",
                  height: { xs: "50px", sm: "54px", md: "58px" },
                  borderRadius: "8px",
                  backgroundColor: "#FFFFFF",
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
                  color: "#171313",
                  transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                  "& .MuiSelect-select": {
                    fontFamily: "'Source Serif 4', serif !important",
                    padding: {
                      xs: "14px 48px 14px 16px !important",
                      md: "16px 48px 16px 20px !important",
                    },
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
                {ENQUIRY_TYPES.map((type) => (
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
            </Grid>

            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{ width: "100%", minWidth: 0 }}
            >
              <Typography sx={labelStyle}>Email Address</Typography>
              <TextField
                fullWidth
                type="email"
                placeholder="ex: reddy124@gmail.com"
                value={formData.emailAddress}
                onChange={handleChange("emailAddress")}
                sx={getFieldStyle(Boolean(formData.emailAddress.trim()))}
              />
            </Grid>

            <Grid
              size={{ xs: 12 }}
              sx={{ width: "100%", minWidth: 0 }}
            >
              <Typography sx={labelStyle}>
                Additional Requirements / Message
              </Typography>

              <TextField
                fullWidth
                multiline
                minRows={2}
                placeholder="Start typing..."
                value={formData.message}
                onChange={handleChange("message")}
                sx={{
                  width: "100% !important",
                  display: "block",
                  "& .MuiFormControl-root": {
                    width: "100% !important",
                  },
                  "& .MuiOutlinedInput-root": {
                    width: "100% !important",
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
                    width: "100% !important",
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
            </Grid>
          </Grid>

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
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      agreed: e.target.checked,
                    }))
                  }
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
            {loading ? (
              <CircularProgress size={20} sx={{ color: "#FFFFFF", mx: "auto" }} />
            ) : (
              <>
                <Box component="span">Submit Enquiry</Box>
                <Box component="span" sx={{ fontSize: "18px", lineHeight: 1 }}>
                  →
                </Box>
              </>
            )}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}