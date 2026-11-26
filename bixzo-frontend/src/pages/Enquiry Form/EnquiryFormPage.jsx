"use client";

import React, { useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  Radio,
  FormControlLabel,
  Select,
  MenuItem,
  Grid,
} from "@mui/material";

const burgundy = "#550011";

const occasionTypes = [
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

const quantities = [
  "10–25 Boxes",
  "26–50 Boxes",
  "51–100 Boxes",
  "101–250 Boxes",
  "251–500 Boxes",
  "500+ Boxes",
];

const boxTypes = [
  "Kids",
  "Healthy",
  "Premium",
  "Normal",
  "MIXZO – Build Your Own Box",
  "Need Assistance Choosing",
];

const budgets = [
  "Below ₹250",
  "₹250–₹500",
  "₹501–₹800",
  "₹801–₹1000",
  "₹1001–₹1500",
  "Above ₹1000",
  "Flexible / Need Suggestions",
];

const fieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "4px",
    backgroundColor: "#FFFFFF",
    fontFamily: "Delight, sans-serif",
    fontSize: { xs: "11px", md: "12px" },
    height: { xs: "34px", md: "35px" },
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
  },
  "& .MuiInputBase-input::placeholder": {
    color: "#B8B8B8",
    opacity: 1,
  },
};

const labelStyle = {
  fontFamily: "Delight, sans-serif",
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
        minHeight: { xs: "32px", md: "35px" },
        px: { xs: "10px !important", md: "12px !important" },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: { xs: "16px 16px 0 0", md: "24px 24px 0 0" },
      }}
    >
      <Typography
        sx={{
          fontFamily: "Alga, serif",
          fontSize: {
            xs: "18px",
            sm: "21px",
            md: "24px",
          },
          fontWeight: 400,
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
          width: { xs: "13px", md: "14px" },
          height: { xs: "13px", md: "14px" },
          borderRadius: "50%",
          backgroundColor: "#FFFFFF",
          color: burgundy,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "10px",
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
        width: { xs: "100%", sm: "135px", md: "142px" },
        height: { xs: "40px", sm: "44px", md: "48px" },
        minWidth: { xs: "100%", sm: "135px", md: "142px" },
        backgroundColor: "#550011",
        color: "#FFFFFF",
        borderRadius: "44px",
        textTransform: "none",
        fontFamily: "Delight, sans-serif",
        fontSize: { xs: "14px", sm: "15px", md: "16px" },
        fontWeight: 400,
        boxShadow: "none",
        "&:hover": {
          backgroundColor: "#550011",
          boxShadow: "none",
        },
      }}
    >
      Save Details
    </Button>
  );
}

export default function EnquiryFormPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    phone: "",
    email: "",
    eventDate: "",
    eventLocation: "",
    deliveryCity: "Hyderabad",
    occasion: "Corporate Gifting",
    quantity: "26–50 Boxes",
    boxTypes: ["Premium"],
    budget: "₹250–₹500",
    customizedPackaging: "",
    branding: "",
    message: "",
    agreed: false,
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleBoxType = (type) => {
    setFormData((prev) => ({
      ...prev,
      boxTypes: prev.boxTypes.includes(type)
        ? prev.boxTypes.filter((item) => item !== type)
        : [...prev.boxTypes, type],
    }));
  };

  const radioStyle = {
    width: { xs: "26px", sm: "30px", md: "33px" },
    height: { xs: "26px", sm: "30px", md: "33px" },
    padding: "2px !important",
    color: "#C0C0C0",
    "&.Mui-checked": {
      color: burgundy,
    },
    "& .MuiSvgIcon-root": {
      fontSize: { xs: "22px", sm: "26px", md: "29px" },
    },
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
    fontFamily: "Delight, sans-serif",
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
  };

  const chipStyle = (selected) => ({
    width: { xs: "calc(50% - 4px)", sm: "165px", md: "183px" },
    height: { xs: "36px", md: "39px" },
    minWidth: { xs: "unset", sm: "165px", md: "183px" },
    px: { xs: "6px !important", md: "10px !important" },
    border: selected ? "0.5px solid #550011" : "0.5px solid #A7A7A7",
    backgroundColor: selected ? "#550011" : "#FFFFFF",
    color: selected ? "#FFFFFF" : "#444444",
    borderRadius: "8px",
    fontFamily: "Delight, sans-serif",
    fontSize: { xs: "12px", sm: "14px", md: "16px" },
    fontWeight: 400,
    lineHeight: "115%",
    textTransform: "none",
    whiteSpace: "normal",
    boxShadow: "none",
    "&:hover": {
      backgroundColor: selected ? "#550011" : "#FFF5F5",
      border: "0.5px solid #550011",
      boxShadow: "none",
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Occasion enquiry:", formData);
    router.push("/enquiry-success");
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1400px",
        mx: "auto !important",
        px: { xs: "12px !important", sm: "20px !important", md: "30px !important" },
        py: { xs: "12px !important", md: "20px !important" },
        display: "flow-root",
        background: {
          xs: "linear-gradient(to bottom, #5C1628 0px, #5C1628 70px, #FFFDFD 70px)",
          md: "linear-gradient(to bottom, #5C1628 0px, #5C1628 100px, #FFFDFD 100px)",
        },
        fontFamily: "Delight, sans-serif",
      }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        {/* BANNER SECTION */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: {
              xs: "145px",
              sm: "175px",
              md: "210px",
            },
            borderRadius: "10px",
            overflow: "hidden",
            mb: { xs: "14px !important", md: "18px !important" },
            backgroundColor: burgundy,
            backgroundImage: `url('/enquiry.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            mt: { xs: "70px !important", md: "100px !important" },
          }}
        >
          {/* FOREGROUND IMAGE */}
          <Box
            component="img"
            src="/enquiry1.svg"
            alt="People enjoying BIXZO products"
            sx={{
              position: "absolute",
              right: 0,
              top: 0,
              width: { xs: "45%", sm: "50%", md: "48%" },
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              maskImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 300' preserveAspectRatio='none'%3E%3Cpath d='M120 0 H500 V300 H0 Q45 220 120 0 Z' fill='white'/%3E%3C/svg%3E\")",
              maskSize: "100% 100%",
              maskRepeat: "no-repeat",
            }}
          />

          {/* BANNER TEXT */}
          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              width: { xs: "65%", sm: "58%", md: "55%" },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              pl: { xs: "14px !important", sm: "25px !important", md: "40px !important" },
              pr: "5px !important",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontSize: {
                  xs: "20px",
                  sm: "32px",
                  md: "40px",
                },
                fontWeight: 400,
                fontStyle: "normal",
                color: "#FFFFFF",
                lineHeight: { xs: "110%", md: "100%" },
                letterSpacing: "0%",
                textTransform: "uppercase",
              }}
            >
              PLANNING SOMETHING SPECIAL?
            </Typography>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: {
                  xs: "11px",
                  sm: "14px",
                  md: "16px",
                },
                fontWeight: 400,
                fontStyle: "normal",
                color: "#F5DDE0",
                lineHeight: { xs: "125%", md: "100%" },
                letterSpacing: "0%",
                mt: { xs: "6px !important", md: "8px !important" },
                maxWidth: "390px",
              }}
            >
              Share your requirements with us, and let us make your
              special occasion even more memorable with delicious food.
            </Typography>
          </Box>
        </Box>

        {/* PERSONAL DETAILS */}
        <Box
          sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: "9px",
            boxShadow: "0px 2px 12px rgba(0,0,0,0.04)",
            mb: { xs: "14px !important", md: "18px !important" },
          }}
        >
          <SectionHeader title="Personal Details" />

          <Box
            sx={{
              p: { xs: "12px !important", sm: "15px !important", md: "18px !important" },
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              columnGap: { xs: "12px", md: "18px" },
              rowGap: { xs: "12px", md: "15px" },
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

            <Box sx={{ gridColumn: { xs: "1", sm: "1 / -1" } }}>
              <SaveButton />
            </Box>
          </Box>
        </Box>

        {/* OCCASION DETAILS */}
        <Box
          sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: "9px",
            boxShadow: "0px 2px 12px rgba(0,0,0,0.04)",
            mb: { xs: "14px !important", md: "18px !important" },
          }}
        >
          <SectionHeader title="Occasion Details" />

          <Box sx={{ p: { xs: "12px !important", sm: "15px !important", md: "18px !important" } }}>
            <Typography sx={labelStyle}>
              Select Occasion Type*
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: { xs: "8px", md: "7px" },
                mb: { xs: "16px !important", md: "20px !important" },
              }}
            >
              {occasionTypes.map((type) => (
                <Button
                  key={type}
                  type="button"
                  onClick={() => updateField("occasion", type)}
                  sx={chipStyle(formData.occasion === type)}
                >
                  {type}
                </Button>
              ))}
            </Box>

            <Box
              sx={{
                borderTop: "1px solid #EEEEEE",
                pt: { xs: "14px !important", md: "18px !important" },
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1.7fr 1fr",
                },
                gap: { xs: "12px", md: "15px" },
                alignItems: "start",
              }}
            >
              <FormField
                label="Event Date*"
                type="date"
                value={formData.eventDate}
                onChange={(e) => updateField("eventDate", e.target.value)}
              />

              <Box>
                <Typography sx={labelStyle}>
                  Event Location*
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  minRows={2}
                  placeholder="Enter event location..."
                  value={formData.eventLocation}
                  onChange={(e) =>
                    updateField("eventLocation", e.target.value)
                  }
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#FFFFFF",
                      borderRadius: "5px",
                      fontFamily: "Delight, sans-serif",
                      fontSize: { xs: "11px", md: "12px" },
                      alignItems: "flex-start",
                      boxShadow: "0px 4px 25px 0px #FFE1E1",
                      "& fieldset": {
                        border: "none",
                      },
                      "&:hover fieldset": {
                        border: "none",
                      },
                      "&.Mui-focused fieldset": {
                        border: "none",
                      },
                    },
                    "& .MuiInputBase-input": {
                      padding: "9px 10px !important",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      color: "#B8B8B8",
                      opacity: 1,
                    },
                  }}
                />
              </Box>

              <Box>
                <Typography sx={labelStyle}>
                  Delivery City
                </Typography>

                <Select
                  fullWidth
                  size="small"
                  value={formData.deliveryCity}
                  onChange={(e) =>
                    updateField("deliveryCity", e.target.value)
                  }
                  sx={{
                    height: { xs: "34px", md: "35px" },
                    borderRadius: "4px",
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "11px", md: "12px" },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#E5E5E5",
                    },
                  }}
                >
                  <MenuItem value="Hyderabad">Hyderabad</MenuItem>
                  <MenuItem value="Bangalore">Bangalore</MenuItem>
                  <MenuItem value="Mumbai">Mumbai</MenuItem>
                  <MenuItem value="Chennai">Chennai</MenuItem>
                  <MenuItem value="Delhi">Delhi</MenuItem>
                </Select>
              </Box>
            </Box>

            <Box sx={{ mt: { xs: "12px !important", md: "15px !important" } }}>
              <SaveButton />
            </Box>
          </Box>
        </Box>

        {/* ORDER REQUIREMENTS */}
        <Box
          sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: "9px",
            boxShadow: "0px 2px 12px rgba(0,0,0,0.04)",
            mb: { xs: "12px !important", md: "15px !important" },
          }}
        >
          <SectionHeader title="Order Requirements" />

          <Box sx={{ p: { xs: "12px !important", sm: "15px !important", md: "18px !important" } }}>
            {/* APPROXIMATE QUANTITY */}
            <Box sx={{ mb: { xs: "14px !important", md: "17px !important" } }}>
              <Typography sx={labelStyle}>
                Approximate Quantity
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: { xs: "8px", md: "7px" },
                }}
              >
                {quantities.map((quantity) => (
                  <Button
                    key={quantity}
                    type="button"
                    onClick={() => updateField("quantity", quantity)}
                    sx={chipStyle(formData.quantity === quantity)}
                  >
                    {quantity}
                  </Button>
                ))}
              </Box>
            </Box>

            <Box sx={{ borderTop: "1px solid #EEEEEE", my: { xs: "12px !important", md: "16px !important" } }} />

            {/* PREFERRED BOX TYPE */}
            <Box sx={{ mb: { xs: "14px !important", md: "17px !important" } }}>
              <Typography sx={labelStyle}>
                Preferred Box Type*
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  columnGap: { xs: "10px", sm: "16px" },
                  rowGap: "7px",
                }}
              >
                {boxTypes.map((type) => (
                  <FormControlLabel
                    key={type}
                    control={
                      <Checkbox
                        size="small"
                        checked={formData.boxTypes.includes(type)}
                        onChange={() => toggleBoxType(type)}
                        sx={checkboxStyle}
                      />
                    }
                    label={type}
                    sx={optionLabelStyle}
                  />
                ))}
              </Box>
            </Box>

            <Box sx={{ borderTop: "1px solid #EEEEEE", my: { xs: "12px !important", md: "16px !important" } }} />

            {/* BUDGET PER BOX */}
            <Box sx={{ mb: { xs: "14px !important", md: "17px !important" } }}>
              <Typography sx={labelStyle}>
                Budget Per Box
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  columnGap: { xs: "10px", sm: "15px" },
                  rowGap: "7px",
                }}
              >
                {budgets.map((budget) => (
                  <FormControlLabel
                    key={budget}
                    control={
                      <Radio
                        size="small"
                        checked={formData.budget === budget}
                        onChange={() => updateField("budget", budget)}
                        sx={radioStyle}
                      />
                    }
                    label={budget}
                    sx={optionLabelStyle}
                  />
                ))}
              </Box>
            </Box>

            <Box sx={{ borderTop: "1px solid #EEEEEE", my: { xs: "12px !important", md: "16px !important" } }} />

            {/* CUSTOMIZATION REQUIREMENTS */}
            <Box sx={{ mb: { xs: "14px !important", md: "17px !important" } }}>
              <Typography sx={labelStyle}>
                Customization Requirements
              </Typography>

              <Grid
                container
                spacing={2}
                sx={{
                  rowGap: { xs: "12px", md: "15px" },
                  columnGap: { xs: "12px", md: "15px" },
                  mt: { xs: "12px !important", md: "20px !important" },
                }}
              >
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Typography sx={{ ...labelStyle, fontSize: { xs: "13px", sm: "14px", md: "16px" } }}>
                    Do you require customized packaging?
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {["Yes", "No", "Need to discuss"].map((option) => (
                      <FormControlLabel
                        key={option}
                        control={
                          <Radio
                            size="small"
                            checked={formData.customizedPackaging === option}
                            onChange={() =>
                              updateField("customizedPackaging", option)
                            }
                            sx={radioStyle}
                          />
                        }
                        label={option}
                        sx={optionLabelStyle}
                      />
                    ))}
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 5 }}>
                  <Typography sx={{ ...labelStyle, fontSize: { xs: "13px", sm: "14px", md: "16px" } }}>
                    Do you require branding (logo printing)?
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {["Yes", "No", "Need to discuss"].map((option) => (
                      <FormControlLabel
                        key={option}
                        control={
                          <Radio
                            size="small"
                            checked={formData.branding === option}
                            onChange={() => updateField("branding", option)}
                            sx={radioStyle}
                          />
                        }
                        label={option}
                        sx={optionLabelStyle}
                      />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Box>

            <Box sx={{ borderTop: "1px solid #EEEEEE", my: { xs: "12px !important", md: "16px !important" } }} />

            {/* ADDITIONAL REQUIREMENTS */}
            <Box>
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
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "11px", md: "12px" },
                    "& fieldset": {
                      borderColor: "transparent",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: burgundy,
                    },
                  },
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* TERMS AND SUBMIT */}
        <Box sx={{ mb: { xs: "12px !important", md: "10px !important" } }}>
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
            sx={{
              ...optionLabelStyle,
              "& .MuiFormControlLabel-label": {
                fontSize: { xs: "13px", sm: "14px", md: "16px" },
              },
            }}
          />
        </Box>

        <Button
          type="submit"
          variant="contained"
          disabled={!formData.agreed}
          sx={{
            width: { xs: "100%", sm: "auto" },
            height: { xs: "40px", md: "auto" },
            backgroundColor: burgundy,
            color: "#FFFFFF",
            borderRadius: "20px",
            px: { xs: "16px !important", md: "18px !important" },
            py: { xs: "8px !important", md: "7px !important" },
            fontFamily: "Delight, sans-serif",
            fontSize: { xs: "13px", md: "11px" },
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