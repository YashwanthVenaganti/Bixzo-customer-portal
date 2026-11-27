"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  FormControlLabel,
  Checkbox,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  BG,
  buttonStyles,
  backButtonStyles,
} from "./checkoutStyles";

/* CARD TEXTFIELD STYLES */
const cardFieldStyles = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    height: "37px",
    padding: "0px",
    backgroundColor: "transparent",
    borderRadius: "5px",
    fontFamily: "Delight, sans-serif",
    fontSize: { xs: "10px", md: "11px" },
    color: "#FFFFFF",

    "& fieldset": {
      borderColor: "rgba(255,255,255,0.35)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(255,255,255,0.65)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#FFFFFF",
    },
  },

  "& .MuiOutlinedInput-input": {
    padding: "8px 0px 8px 8px !important",
    color: "#FFFFFF",
    fontFamily: "Delight, sans-serif",
    fontSize: { xs: "10px", md: "11px" },
    textAlign: "left",
    boxSizing: "border-box",
  },

  "& input::placeholder": {
    color: "rgba(255,255,255,0.65)",
    opacity: 1,
  },
};

/* UPI TEXTFIELD STYLES */
const upiFieldStyles = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    height: "38px",
    padding: "0px",
    backgroundColor: "transparent",
    borderRadius: "6px",
    fontFamily: "Delight, sans-serif",
    fontSize: { xs: "10px", md: "11px" },
    color: "#171313",

    "& fieldset": {
      borderColor: "#DDDDDD",
    },
    "&:hover fieldset": {
      borderColor: "#BBBBBB",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#850015",
    },
  },

  "& .MuiOutlinedInput-input": {
    padding: "8px 0px 8px 8px !important",
    color: "#171313",
    fontFamily: "Delight, sans-serif",
    fontSize: { xs: "10px", md: "11px" },
    textAlign: "left",
    boxSizing: "border-box",
  },

  "& input::placeholder": {
    color: "#B8B8B8",
    opacity: 1,
  },
};

/* LABEL STYLES */
const cardLabelStyles = {
  fontFamily: "Delight, sans-serif",
  fontSize: "10px",
  fontWeight: 400,
  color: "#FFFFFF",
  mb: "6px !important",
};

const upiLabelStyles = {
  fontFamily: "Delight, sans-serif",
  fontSize: "10px",
  fontWeight: 400,
  color: "#171313",
  mb: "7px !important",
};

/* REUSABLE CARD FIELD */
function CardField({
  label,
  value,
  onChange,
  placeholder,
  endAdornment,
  type = "text",
}) {
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Typography sx={cardLabelStyles}>
        {label}
      </Typography>

      <TextField
        fullWidth
        size="small"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        sx={cardFieldStyles}
        InputProps={{
          endAdornment: endAdornment || null,
        }}
      />
    </Box>
  );
}

export default function PaymentStep({
  total = 0,
  onBack,
  onComplete,
}) {
  const [method, setMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upi, setUpi] = useState("");
  const [showCvv, setShowCvv] = useState(false);

  const submit = (event) => {
    event.preventDefault();

    if (method === "upi" && !upi.trim()) return;

    if (
      method === "card" &&
      (!cardNumber.trim() ||
        !name.trim() ||
        !expiry.trim() ||
        !cvv.trim())
    ) {
      return;
    }

    onComplete({
      method,
      cardNumber,
      name,
      expiry,
      upi,
    });
  };

  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: "12px !important", sm: "24px !important", md: "40px !important" },
        py: "20px !important",
        backgroundColor: BG,
        boxSizing: "border-box",
        mt: { xs: "65px !important", sm: "80px !important", md: "100px !important" },
      }}
    >
      {/* PAYMENT TITLE */}
      <Box sx={{ mb: "16px !important" }}>
        <Typography
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "20px", sm: "24px", md: "28px" },
            fontWeight: 400,
            fontStyle: "normal",
            lineHeight: { xs: "115%", md: "100%" },
            letterSpacing: "0%",
            color: "#171313",
            textTransform: "uppercase",
          }}
        >
          PAYMENT
        </Typography>

        <Typography
          sx={{
            mt: "6px !important",
            fontFamily: "Delight, sans-serif",
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            fontWeight: 400,
            fontStyle: "normal",
            lineHeight: { xs: "135%", md: "100%" },
            letterSpacing: "0%",
            color: "#999393",
            maxWidth: "450px",
          }}
        >
          Choose your preferred payment method to complete your BIXZO order.
        </Typography>
      </Box>

      <Box component="form" onSubmit={submit}>
        {/* PAYMENT GRID */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "minmax(0, 1.35fr) minmax(0, 1fr)",
            },
            gap: {
              xs: "12px",
              sm: "15px",
            },
            alignItems: "start",
            width: "100%",
          }}
        >
          {/* CREDIT / DEBIT CARD */}
          <Box
            sx={{
              width: "100%",
              minWidth: 0,
              backgroundImage:
                "linear-gradient(rgba(75, 10, 5, 0.18), rgba(75, 10, 5, 0.18)), url('/payment.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundColor: "#4A1008",
              borderRadius: "8px",
              color: "#FFFFFF",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            {/* CARD HEADER */}
            <Box
              onClick={() => setMethod("card")}
              sx={{
                height: { xs: "44px", md: "48px" },
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                px: "14px !important",
                borderBottom: "1px solid rgba(255,255,255,0.18)",
                cursor: "pointer",
                boxSizing: "border-box",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px", md: "13px" },
                  fontWeight: 500,
                  color: "#FFFFFF",
                  m: "0px !important",
                }}
              >
                Credit / Debit Card
              </Typography>

              <svg
                width="19"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path d="M3 5H21V19H3V5Z" fill="white" />
                <path
                  d="M3 9H21"
                  stroke="#5A0C08"
                  strokeWidth="2"
                />
                <path
                  d="M15 15H18"
                  stroke="#5A0C08"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </Box>

            {/* CARD FORM */}
            <Box
              sx={{
                p: { xs: "16px 11px 14px !important", md: "24px 11px 14px !important" },
              }}
            >
              {/* RESPONSIVE CARD FIELDS GRID */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  columnGap: "10px",
                  rowGap: "10px",
                  width: "100%",
                }}
              >
                <CardField
                  label="Enter Card Number"
                  placeholder="123456-9000-9000"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(e.target.value)
                  }
                />

                <CardField
                  label="Full Name"
                  placeholder="ex: john marcus"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />

                <CardField
                  label="Expiration Date"
                  placeholder="06/21"
                  value={expiry}
                  onChange={(e) =>
                    setExpiry(e.target.value)
                  }
                />

                <CardField
                  label="CVV"
                  placeholder="407-1"
                  value={cvv}
                  onChange={(e) =>
                    setCvv(e.target.value)
                  }
                  type={showCvv ? "text" : "password"}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() =>
                          setShowCvv((prev) => !prev)
                        }
                        edge="end"
                        sx={{
                          color: "rgba(255,255,255,0.75)",
                          p: "3px",
                        }}
                      >
                        {showCvv ? (
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M2 12S5.5 5 12 5s10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="12"
                              cy="12"
                              r="3"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                          </svg>
                        ) : (
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M3 3L21 21"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                            <path
                              d="M10.6 5.2C11.05 5.07 11.52 5 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 3.9M6.2 6.3C3.5 8.1 2 12 2 12s3.5 7 10 7c1.2 0 2.3-.25 3.3-.65"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                />
              </Box>

              {/* PERSONAL INFORMATION */}
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  fontWeight: 400,
                  color: "#FFFFFF",
                  mt: { xs: "15px !important", md: "19px !important" },
                  mb: "7px !important",
                }}
              >
                Personal Information
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <FormControlLabel
                  sx={{ m: "0px !important" }}
                  control={
                    <Checkbox
                      defaultChecked
                      size="small"
                      sx={{
                        color: "#FFFFFF",
                        p: "2px !important",
                        mr: "4px !important",
                        "&.Mui-checked": {
                          color: "#FFFFFF",
                        },
                        "& .MuiSvgIcon-root": {
                          fontSize: "17px",
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "10px",
                        color: "rgba(255,255,255,0.85)",
                      }}
                    >
                      S VAMSI KRISHNA
                    </Typography>
                  }
                />

                <FormControlLabel
                  sx={{ m: "0px !important" }}
                  control={
                    <Checkbox
                      defaultChecked
                      size="small"
                      sx={{
                        color: "#FFFFFF",
                        p: "2px !important",
                        mr: "4px !important",
                        "&.Mui-checked": {
                          color: "#FFFFFF",
                        },
                        "& .MuiSvgIcon-root": {
                          fontSize: "17px",
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "10px",
                        color: "rgba(255,255,255,0.85)",
                      }}
                    >
                      Global Visa
                    </Typography>
                  }
                />
              </Box>
            </Box>
          </Box>

          {/* UPI SECTION */}
          <Box
            sx={{
              width: "100%",
              minWidth: 0,
              backgroundColor: "#FFFFFF",
              borderRadius: "8px",
              overflow: "hidden",
              boxSizing: "border-box",
              border: { xs: "1px solid #EAE5E5", sm: "none" },
            }}
          >
            {/* UPI HEADER */}
            <Box
              onClick={() => setMethod("upi")}
              sx={{
                height: { xs: "44px", md: "48px" },
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                px: "14px !important",
                borderBottom: "1px solid #EAE5E5",
                cursor: "pointer",
                gap: "8px",
                boxSizing: "border-box",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px", md: "13px" },
                  fontWeight: 500,
                  color: "#171313",
                  m: "0px !important",
                }}
              >
                UPI
              </Typography>

              {/* UPI LOGOS */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#673AB7",
                  }}
                >
                  ●
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Arial",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#4285F4",
                  }}
                >
                  G
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Arial",
                    fontSize: "12px",
                    color: "#555555",
                  }}
                >
                  Pay
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Arial",
                    fontSize: "13px",
                    fontWeight: 800,
                    color: "#171313",
                  }}
                >
                  paytm
                </Typography>
              </Box>
            </Box>

            {/* UPI FORM */}
            <Box
              sx={{
                p: { xs: "14px !important", md: "18px 14px !important" },
              }}
            >
              <Typography sx={upiLabelStyles}>
                Enter UPI ID
              </Typography>

              <TextField
                fullWidth
                size="small"
                placeholder="8900467823@ybl"
                value={upi}
                onChange={(e) =>
                  setUpi(e.target.value)
                }
                sx={upiFieldStyles}
              />

              {/* UPI ACCOUNT */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: "6px",
                  mt: "12px !important",
                }}
              >
                <Box
                  sx={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    backgroundColor: "#DDDDDD",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5 12L10 17L20 7"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Box>

                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "10px",
                    fontWeight: 500,
                    color: "#171313",
                    m: "0px !important",
                  }}
                >
                  VAMSI KRISHNA
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* PAYMENT BUTTONS */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(2, 170px)",
            },
            gap: "8px",
            mt: { xs: "16px !important", md: "12px !important" },
          }}
        >
          <Button
            type="submit"
            sx={{
              ...buttonStyles,
              width: "100%",
              minWidth: 0,
              height: "36px",
              borderRadius: "30px",
              fontFamily: "Delight, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              textTransform: "none",
              px: "12px !important",
              py: "8px !important",
            }}
          >
            Pay ₹{(total || 0).toLocaleString("en-IN")}
          </Button>

          <Button
            type="button"
            onClick={onBack}
            sx={{
              ...backButtonStyles,
              width: "100%",
              minWidth: 0,
              height: "36px",
              borderRadius: "30px",
              fontFamily: "Delight, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              textTransform: "none",
              px: "12px !important",
              py: "8px !important",
            }}
          >
            Cancel & Return
          </Button>
        </Box>
      </Box>
    </Box>
  );
}