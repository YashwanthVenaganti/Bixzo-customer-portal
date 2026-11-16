"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { LockOutlined } from "@mui/icons-material";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim()) {
      setErrorMsg("Please enter your email address or phone number.");
      return;
    }

    setLoading(true);

    try {
      // Replace this simulated API call with your OTP API.
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmitted(true);
    } catch (err) {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        background: "#FFFAFA",
        backgroundImage:
          "radial-gradient(circle at 100% 100%, rgba(255, 225, 230, 0.45), transparent 45%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: "16px !important",
        py: "24px !important",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "400px",
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Lock Icon and Heading */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          {/* Lock Icon */}
          <Box
            sx={{
              width: { xs: "60px", sm: "75px", md: "89px" },
              height: { xs: "60px", sm: "75px", md: "89px" },
              borderRadius: "50%",
              backgroundColor: "#FFFFFF",
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: {
                xs: "12px !important",
                sm: "14px !important",
                md: "16px !important",
              },
              flexShrink: 0,
            }}
          >
            <LockOutlined
              sx={{
                color: "#111111",
                fontSize: { xs: 20, sm: 23, md: 26 },
              }}
            />
          </Box>

          {/* Heading */}
          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: {
                xs: "26px",
                sm: "32px",
                md: "36px",
              },
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#222222",
              textAlign: "center",
              textTransform: "uppercase",
              mb: { xs: 0.5, sm: 0.6, md: 0.7 },
              width: "100%",
            }}
          >
            RESET PASSWORD
          </Typography>
        </Box>

        {/* Description */}
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: {
              xs: "12px",
              sm: "14px",
              md: "16px",
            },
            fontWeight: 300,
            fontStyle: "normal",
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "#333333",
            textAlign: "center",
            mb: {
              xs: "24px !important",
              sm: "28px !important",
              md: "32px !important",
            },
            mt: "20px !important",
            width: "100%",
          }}
        >
          Enter your registered email address or phone number to reset
          your password.
        </Typography>

        {/* Form */}
        {!submitted ? (
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ width: "100%" }}
          >
            {/* Email Label */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: {
                  xs: "12px",
                  sm: "14px",
                  md: "16px",
                },
                fontWeight: 400,
                fontStyle: "normal",
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#222222",
                mb: "10px !important",
              }}
            >
              Email Address / Phone Number
            </Typography>

            {/* Email Input */}
            <TextField
              fullWidth
              variant="outlined"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMsg("");
              }}
              placeholder="example@gmail.com"
              autoComplete="email"
              size="small"
              sx={{
                width: "100%",
                maxWidth: "500px",

                "& .MuiOutlinedInput-root": {
                  height: {
                    xs: "48px",
                    md: "50px",
                  },
                  backgroundColor: "#FFFFFF",
                  borderRadius: "8px",
                  boxShadow: "0px 4px 25px 0px #FFE1E1",
                  fontFamily: "Delight, sans-serif",
                  fontSize: {
                    xs: "14px",
                    sm: "15px",
                    md: "16px",
                  },
                  fontWeight: 400,
                  lineHeight: "100%",
                  letterSpacing: "0%",

                  "& fieldset": {
                    border: "none",
                  },
                  "&:hover fieldset": {
                    border: "none",
                  },
                  "&.Mui-focused fieldset": {
                    border: "1px solid #99000D",
                  },
                },

                "& .MuiInputBase-input": {
                  padding: "0px 16px",
                  height: "100%",
                  boxSizing: "border-box",
                },

                "& .MuiInputBase-input::placeholder": {
                  color: "#777777",
                  opacity: 1,
                  ml: "20px !important",
                },
              }}
            />

            {/* Error Message */}
            {errorMsg && (
              <Typography
                sx={{
                  fontSize: {
                    xs: "12px",
                    sm: "14px",
                    md: "8px",
                  },
                  color: "#D00000",
                  mt: 0.5,
                }}
              >
                {errorMsg}
              </Typography>
            )}

            {/* Send OTP Button */}
            <Button
              type="submit"
              fullWidth
              disabled={loading}
              sx={{
                mt: {
                  xs: "12px !important",
                  sm: "13px !important",
                  md: "14px !important",
                },
                width: "100%",
                maxWidth: "500px",
                height: {
                  xs: "48px",
                  sm: "54px",
                  md: "58px",
                },
                minHeight: "unset",
                borderRadius: "44px",
                backgroundColor: "#99000D",
                color: "#FFFFFF",
                fontFamily: "Delight, sans-serif",
                fontSize: {
                  xs: "14px",
                  sm: "15px",
                  md: "16px",
                },
                fontWeight: 400,
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "none",
                boxShadow: "0px 4px 25px 0px #FFE1E1",

                "&:hover": {
                  backgroundColor: "#80000A",
                  boxShadow: "0px 4px 25px 0px #FFE1E1",
                },

                "&.Mui-disabled": {
                  backgroundColor: "#99000D",
                  color: "#FFFFFF",
                  opacity: 0.7,
                },
              }}
            >
              {loading ? (
                <CircularProgress
                  size={20}
                  sx={{ color: "#FFFFFF" }}
                />
              ) : (
                "Send OTP"
              )}
            </Button>
          </Box>
        ) : (
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: {
                xs: "13px",
                sm: "14px",
                md: "10px",
              },
              color: "#99000D",
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            OTP has been sent successfully to {email}.
          </Typography>
        )}
      </Box>
    </Box>
  );
}

ForgotPasswordPage.noHeaderFooter = true;