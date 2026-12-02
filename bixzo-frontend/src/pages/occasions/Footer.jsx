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
  "Corporate Events",
  "Birthday Celebrations",
  "Kids Parties",
  "Festivals",
  "Weddings & Festive",
  "Return Gifts",
  "Other",
];

const DELIVERY_CITIES = ["Bangalore", "Hyderabad"];

const fieldStyle = {
  width: "100%",
  maxWidth: { xs: "100%", lg: "643px" },
  "& .MuiOutlinedInput-root": {
    width: "100%",
    height: { xs: "50px", sm: "54px", md: "58px" },
    borderRadius: "8px",
    backgroundColor: "#FFFFFF",
    fontFamily: "'Source Serif 4', serif !important",
    fontSize: { xs: "13.5px", sm: "14.5px", md: "15px" },
    transition: "box-shadow 0.25s ease, border-color 0.25s ease",
    "& fieldset": {
      border: "0.5px solid #A7A7A7 !important",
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
};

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

function FormField({ label, placeholder, type = "text", value, onChange, required = false }) {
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
        sx={fieldStyle}
      />
    </Box>
  );
}

export default function Enquiry({
  occasionType: controlledOccasionType,
  onOccasionChange,
}) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    occasionType: "Office Meetings",
    email: "",
    deliveryCity: "Bangalore",
    eventDate: "",
    budgetPerBox: "",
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

  const activeOccasionType = controlledOccasionType || formData.occasionType;

  const updateField = (field, value) => {
    if (field === "occasionType" && typeof onOccasionChange === "function") {
      onOccasionChange(value);
      return;
    }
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
      subject: activeOccasionType,
      message: formData.message,
      extraDetails: [
        formData.organization?.trim() &&
        `Organization: ${formData.organization.trim()}`,
        formData.deliveryCity?.trim() &&
        `Delivery City: ${formData.deliveryCity.trim()}`,
        formData.eventDate?.trim() &&
        `Event Date: ${formData.eventDate.trim()}`,
        formData.budgetPerBox?.trim() &&
        `Budget Per Box: ${formData.budgetPerBox.trim()}`,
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
      if (typeof onOccasionChange === "function") {
        onOccasionChange("Office Meetings");
      }
      setFormData({
        fullName: "",
        phone: "",
        occasionType: "Office Meetings",
        email: "",
        deliveryCity: "Bangalore",
        eventDate: "",
        budgetPerBox: "",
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
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        background: "#FDF6F06B",
        backgroundColor: "#FDF6F06B",
        pt: {
          xs: "96px !important",
          sm: "108px !important",
          md: "124px !important",
        },
        pb: {
          xs: "48px !important",
          sm: "64px !important",
          md: "80px !important",
        },
        px: {
          xs: "16px !important",
          sm: "28px !important",
          md: "40px !important",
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
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            mb: { xs: "32px !important", sm: "42px !important", md: "52px !important" },
          }}
        >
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
              color: "#7A2838",
              lineHeight: "120%",
              letterSpacing: "0%",
              textAlign: "center",
              mb: { xs: "10px !important", md: "14px !important" },
            }}
          >
            Bulk &amp; Occasion Enquiry Form
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: {
                xs: "26px",
                sm: "36px",
                md: "44px",
                lg: "52px",
              },
              fontWeight: 400,
              fontStyle: "normal",
              color: "#171313",
              lineHeight: "105%",
              letterSpacing: "0.02em",
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            PLANNING SOMETHING SPECIAL?
          </Typography>
        </Box>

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
              value={activeOccasionType}
              onChange={(e) => updateField("occasionType", e.target.value)}
              IconComponent={CircularSelectIcon}
              MenuProps={{
                disableScrollLock: true,
                PaperProps: {
                  sx: {
                    mt: "6px",
                    borderRadius: "12px",
                    boxShadow: "0px 8px 24px rgba(79, 21, 36, 0.12)",
                    overflow: "hidden",

                    "& .MuiList-root": {
                      padding: "6px 0px !important",
                    },
                  },
                },
              }}
              sx={{
                ...fieldStyle,
                height: {
                  xs: "50px",
                  sm: "54px",
                  md: "58px",
                },
                borderRadius: "8px",
                backgroundColor: "#FFFFFF",
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: {
                  xs: "13.5px",
                  sm: "14.5px",
                  md: "15px",
                },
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
              {OCCASION_TYPES.map((option) => (
                <MenuItem
                  key={option}
                  value={option}
                  sx={{
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: "14.5px",
                    fontWeight: 400,
                    minHeight: "42px",
                    padding: "10px 20px !important",
                    paddingLeft: "20px !important",
                    textAlign: "left",
                    justifyContent: "flex-start",

                    "&:hover": {
                      backgroundColor: "#FDF6F0",
                    },

                    "&.Mui-selected": {
                      backgroundColor: "#4F1524 !important",
                      color: "#FFFFFF !important",
                    },

                    "&.Mui-selected:hover": {
                      backgroundColor: "#4F1524 !important",
                    },
                  }}
                >
                  {option}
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

          <Box sx={{ width: "100%", minWidth: 0 }}>
            <Typography sx={labelStyle}>Delivery City</Typography>

            <Select
              fullWidth
              value={formData.deliveryCity}
              onChange={(e) => updateField("deliveryCity", e.target.value)}
              IconComponent={CircularSelectIcon}
              MenuProps={{
                disableScrollLock: true,
                PaperProps: {
                  sx: {
                    mt: "6px",
                    borderRadius: "12px",
                    boxShadow: "0px 8px 24px rgba(79, 21, 36, 0.12)",
                    overflow: "hidden",
                    "& .MuiList-root": {
                      padding: "6px 0px !important",
                    },
                  },
                },
              }}
              sx={{
                ...fieldStyle,
                height: {
                  xs: "50px",
                  sm: "54px",
                  md: "58px",
                },
                borderRadius: "8px",
                backgroundColor: "#FFFFFF",
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: {
                  xs: "13.5px",
                  sm: "14.5px",
                  md: "15px",
                },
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
              {DELIVERY_CITIES.map((city) => (
                <MenuItem
                  key={city}
                  value={city}
                  sx={{
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: "14.5px",
                    fontWeight: 400,
                    minHeight: "42px",
                    padding: "10px 20px !important",
                    paddingLeft: "20px !important",
                    textAlign: "left",
                    justifyContent: "flex-start",

                    "&:hover": {
                      backgroundColor: "#FDF6F0",
                    },

                    "&.Mui-selected": {
                      backgroundColor: "#4F1524 !important",
                      color: "#FFFFFF !important",
                    },

                    "&.Mui-selected:hover": {
                      backgroundColor: "#4F1524 !important",
                    },
                  }}
                >
                  {city}
                </MenuItem>
              ))}
            </Select>

          </Box>

          <FormField
            label="Event Date"
            placeholder="Ex: 13/09/2026"
            value={formData.eventDate}
            onChange={(e) => updateField("eventDate", e.target.value)}
          />

          <FormField
            label="Budget Per Box"
            placeholder="Ex:800"
            value={formData.budgetPerBox}
            onChange={(e) => updateField("budgetPerBox", e.target.value)}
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
              minRows={5}
              placeholder="Start typing..."
              value={formData.message}
              onChange={(e) => updateField("message", e.target.value)}
              sx={{
                width: "100%",

                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#FFFFFF",
                  borderRadius: "8px",
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: {
                    xs: "13.5px",
                    sm: "14.5px",
                    md: "15px",
                  },
                  padding: "0px !important",
                  transition: "box-shadow 0.25s ease, border-color 0.25s ease",

                  "& fieldset": {
                    border: "0.5px solid #A7A7A7 !important",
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

                "& .MuiInputBase-inputMultiline": {
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: {
                    xs: "13.5px",
                    sm: "14.5px",
                    md: "15px",
                  },
                  color: "#171313",
                  padding: {
                    xs: "16px 10px !important",
                    md: "20px 10px !important",
                  },
                  paddingLeft: "10px !important",
                  boxSizing: "border-box",
                  textAlign: "left !important",
                  lineHeight: 1.6,
                },

                "& .MuiInputBase-inputMultiline::placeholder": {
                  color: "#BDBDBD",
                  opacity: 1,
                  fontFamily: "'Source Serif 4', serif !important",
                },
                "& .MuiOutlinedInput-input": {
                  width: "100% !important",
                  boxSizing: "border-box !important",
                  textAlign: "left !important",
                  direction: "ltr !important",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "16px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  padding: "12px 8px 12px 16px !important",
                  color: "#222222",
                },
                "& .MuiOutlinedInput-input::placeholder": {
                  textAlign: "left !important",
                  direction: "ltr !important",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "13x",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#AAAAAA",
                  opacity: "1 !important",
                },
                "& .MuiInputAdornment-root": {
                  marginLeft: "0px !important",
                  marginRight: "4px !important",
                },
              }}
            />

          </Box>
        </Box>

        <Box
          sx={{
            mt: { xs: "20px !important", md: "26px !important" },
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

      <CartStatusSnackbar
        popup={popup}
        onClose={handleClosePopup}
        fallbackRedirect="/occasions"
      />
    </Box>
  );
}