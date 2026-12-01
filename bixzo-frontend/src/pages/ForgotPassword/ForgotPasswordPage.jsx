"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
} from "@mui/material";
import {
  LockOutlined,
  CheckCircleOutlined,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { authService, getApiErrorMessage } from "@/api/authService";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;

const labelSx = {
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
};

const textFieldSx = {

  "& .MuiOutlinedInput-root": {
    height: "48px",
    borderRadius: "6px",
    backgroundColor: "#FFFFFF",
    fontFamily: "Delight, sans-serif",
    paddingLeft: "0px !important",
    paddingRight: "8px !important",
    boxShadow: "0 4px 14px rgba(85,0,17,0.05)",
    "& fieldset": {
      borderColor: "#EEEEEE",
    },
    "&:hover fieldset": {
      borderColor: "#550011",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#550011",
    },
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
    fontSize: "16px",
    lineHeight: "100%",
    letterSpacing: "0%",
    color: "#AAAAAA",
    opacity: "1 !important",
  },
  "& .MuiInputAdornment-root": {
    marginLeft: "0px !important",
    marginRight: "4px !important",
  },
};

const primaryButtonSx = {
  mt: {
    xs: "14px !important",
    sm: "16px !important",
    md: "18px !important",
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
};

const secondaryLinkSx = {
  fontFamily: "Delight, sans-serif",
  fontSize: { xs: "12px", sm: "13px", md: "14px" },
  color: "#555555",
  textDecoration: "underline",
  cursor: "pointer",
  background: "none",
  border: "none",
  padding: 0,
  "&:hover": {
    color: "#99000D",
  },
};

function PasswordField({
  label,
  value,
  onChange,
  showPassword,
  onToggleShow,
  placeholder,
  autoComplete,
}) {
  return (
    <Box sx={{ mt: "16px !important" }}>
      <Typography sx={labelSx}>{label}</Typography>
      <TextField
        fullWidth
        type={showPassword ? "text" : "password"}
        variant="outlined"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        size="small"
        sx={textFieldSx}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={onToggleShow}
                  edge="end"
                  size="small"
                  aria-label={`Toggle ${label.toLowerCase()} visibility`}
                  sx={{ color: "#777777" }}
                >
                  {showPassword ? (
                    <VisibilityOff fontSize="small" />
                  ) : (
                    <Visibility fontSize="small" />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
    </Box>
  );
}

export default function ForgotPasswordPage() {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const otpRefs = useRef([]);

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setTimeout(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg("");
    setInfoMsg("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMsg("Please enter a valid registered email address.");
      return;
    }

    try {
      setLoading(true);
      const responseData = await authService.forgotPassword(trimmedEmail);
      setEmail(trimmedEmail);
      setOtpDigits(Array(OTP_LENGTH).fill(""));
      setNewPassword("");
      setConfirmPassword("");
      setInfoMsg(
        responseData?.message ||
        `A 6-digit OTP has been sent to ${trimmedEmail}.`
      );
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      setStep("reset");
    } catch (err) {
      setErrorMsg(
        getApiErrorMessage(err, "Unable to send OTP. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resending || resendCooldown > 0) return;
    setErrorMsg("");
    setInfoMsg("");

    try {
      setResending(true);
      const responseData = await authService.forgotPassword(email.trim());
      setOtpDigits(Array(OTP_LENGTH).fill(""));
      setInfoMsg(
        responseData?.message ||
        `A new 6-digit OTP has been sent to ${email.trim()}.`
      );
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      otpRefs.current[0]?.focus();
    } catch (err) {
      setErrorMsg(
        getApiErrorMessage(err, "Unable to resend OTP. Please try again.")
      );
    } finally {
      setResending(false);
    }
  };

  const handleOtpChange = (index, rawValue) => {
    const cleaned = rawValue.replace(/\D/g, "");
    setErrorMsg("");

    if (!cleaned) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, OTP_LENGTH).split("");
      setOtpDigits((prev) => {
        const next = [...prev];
        chars.forEach((char, offset) => {
          if (index + offset < OTP_LENGTH) {
            next[index + offset] = char;
          }
        });
        return next;
      });
      const nextFocusIndex = Math.min(index + chars.length, OTP_LENGTH - 1);
      otpRefs.current[nextFocusIndex]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = cleaned;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      e.preventDefault();
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;

    e.preventDefault();
    setErrorMsg("");
    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setOtpDigits(next);

    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg("");

    const otp = otpDigits.join("");
    if (!/^\d{6}$/.test(otp)) {
      setErrorMsg("Please enter the 6-digit OTP sent to your email.");
      return;
    }

    if (newPassword.length < 8) {
      setErrorMsg("New password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg("Passwords do not match. Please re-enter.");
      return;
    }

    try {
      setLoading(true);
      const responseData = await authService.resetPassword({
        email: email.trim(),
        otp,
        newPassword,
      });
      setSuccessMsg(
        responseData?.message ||
        "Password reset successfully. Please log in again."
      );
      setStep("success");
    } catch (err) {
      setErrorMsg(
        getApiErrorMessage(err, "Invalid or expired OTP. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChangeEmail = () => {
    setErrorMsg("");
    setInfoMsg("");
    setOtpDigits(Array(OTP_LENGTH).fill(""));
    setNewPassword("");
    setConfirmPassword("");
    setStep("email");
  };

  const headingText =
    step === "success"
      ? "PASSWORD UPDATED"
      : step === "reset"
        ? "VERIFY & RESET PASSWORD"
        : "RESET PASSWORD";

  const descriptionText =
    step === "success"
      ? successMsg
      : step === "reset"
        ? `Enter the 6-digit OTP sent to ${email} and choose a new password.`
        : "Enter your registered email address to receive an OTP and reset your password.";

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
            {step === "success" ? (
              <CheckCircleOutlined
                sx={{
                  color: "#99000D",
                  fontSize: { xs: 24, sm: 28, md: 32 },
                }}
              />
            ) : (
              <LockOutlined
                sx={{
                  color: "#111111",
                  fontSize: { xs: 20, sm: 23, md: 26 },
                }}
              />
            )}
          </Box>

          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: {
                xs: "20px",
                sm: "24px",
                md: "26px",
              },
              lineHeight: "110%",
              letterSpacing: "0%",
              color: "#222222",
              textAlign: "center",
              textTransform: "uppercase",
              mb: { xs: 0.5, sm: 0.6, md: 0.7 },
              width: "100%",
            }}
          >
            {headingText}
          </Typography>
        </Box>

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
            lineHeight: "135%",
            letterSpacing: "0%",
            color: "#333333",
            textAlign: "center",
            mb: {
              xs: "24px !important",
              sm: "28px !important",
              md: "32px !important",
            },
            mt: "16px !important",
            width: "100%",
          }}
        >
          {descriptionText}
        </Typography>

        {step === "email" && (
          <Box
            component="form"
            onSubmit={handleSendOtp}
            sx={{ width: "100%" }}
          >
            <Typography sx={labelSx}>Email Address</Typography>

            <TextField
              fullWidth
              type="email"
              variant="outlined"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMsg("");
              }}
              placeholder="example@gmail.com"
              autoComplete="email"
              size="small"
              sx={textFieldSx}
            />

            {errorMsg && (
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px", sm: "13px" },
                  color: "#D00000",
                  mt: "8px !important",
                }}
              >
                {errorMsg}
              </Typography>
            )}

            <Button type="submit" fullWidth disabled={loading} sx={primaryButtonSx}>
              {loading ? (
                <CircularProgress size={20} sx={{ color: "#FFFFFF" }} />
              ) : (
                "Send OTP"
              )}
            </Button>

            <Box sx={{ mt: "18px !important", textAlign: "center" }}>
              <Typography component={Link} href="/login" sx={secondaryLinkSx}>
                Back to Login
              </Typography>
            </Box>
          </Box>
        )}

        {step === "reset" && (
          <Box
            component="form"
            onSubmit={handleResetPassword}
            sx={{ width: "100%" }}
          >
            {infoMsg && (
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px", sm: "13px" },
                  color: "#99000D",
                  textAlign: "center",
                  mb: "16px !important",
                  lineHeight: 1.4,
                }}
              >
                {infoMsg}
              </Typography>
            )}

            <Typography sx={labelSx}>Enter 6-Digit OTP</Typography>
            <Box
              onPaste={handleOtpPaste}
              sx={{
                display: "grid",
                gridTemplateColumns: `repeat(${OTP_LENGTH}, minmax(0, 1fr))`,
                gap: { xs: "8px", sm: "10px" },
                width: "100%",
              }}
            >
              {otpDigits.map((digit, index) => (
                <TextField
                  key={index}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  inputRef={(el) => {
                    otpRefs.current[index] = el;
                  }}
                  slotProps={{
                    htmlInput: {
                      inputMode: "numeric",
                      maxLength: 6,
                      "aria-label": `OTP digit ${index + 1}`,
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: { xs: "48px", md: "50px" },
                      backgroundColor: "#FFFFFF",
                      borderRadius: "8px",
                      boxShadow: "0px 4px 25px 0px #FFE1E1",
                      fontFamily: "Delight, sans-serif",
                      fontSize: { xs: "16px", sm: "18px" },
                      fontWeight: 500,
                      "& fieldset": {
                        border: digit
                          ? "1px solid rgba(153, 0, 13, 0.45)"
                          : "none",
                      },
                      "&:hover fieldset": {
                        border: "1px solid rgba(153, 0, 13, 0.45)",
                      },
                      "&.Mui-focused fieldset": {
                        border: "1px solid #99000D",
                      },
                    },
                    "& .MuiInputBase-input": {
                      padding: "0px !important",
                      textAlign: "center",
                      color: "#222222",
                    },
                  }}
                />
              ))}
            </Box>

            <PasswordField
              label="New Password"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setErrorMsg("");
              }}
              showPassword={showNewPassword}
              onToggleShow={() => setShowNewPassword((prev) => !prev)}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
            />

            <PasswordField
              label="Confirm Password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setErrorMsg("");
              }}
              showPassword={showConfirmPassword}
              onToggleShow={() => setShowConfirmPassword((prev) => !prev)}
              placeholder="Re-enter new password"
              autoComplete="new-password"
            />

            {errorMsg && (
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px", sm: "13px" },
                  color: "#D00000",
                  mt: "10px !important",
                }}
              >
                {errorMsg}
              </Typography>
            )}

            <Button type="submit" fullWidth disabled={loading} sx={primaryButtonSx}>
              {loading ? (
                <CircularProgress size={20} sx={{ color: "#FFFFFF" }} />
              ) : (
                "Reset Password"
              )}
            </Button>

            <Box
              sx={{
                mt: "18px !important",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <Box
                component="button"
                type="button"
                onClick={handleChangeEmail}
                sx={secondaryLinkSx}
              >
                Change email
              </Box>

              <Box
                component="button"
                type="button"
                onClick={handleResendOtp}
                disabled={resending || resendCooldown > 0}
                sx={{
                  ...secondaryLinkSx,
                  opacity: resending || resendCooldown > 0 ? 0.6 : 1,
                  cursor:
                    resending || resendCooldown > 0 ? "default" : "pointer",
                  textDecoration:
                    resendCooldown > 0 ? "none" : "underline",
                }}
              >
                {resending
                  ? "Sending..."
                  : resendCooldown > 0
                    ? `Resend OTP in ${resendCooldown}s`
                    : "Resend OTP"}
              </Box>
            </Box>

            <Box sx={{ mt: "16px !important", textAlign: "center" }}>
              <Typography component={Link} href="/login" sx={secondaryLinkSx}>
                Back to Login
              </Typography>
            </Box>
          </Box>
        )}

        {step === "success" && (
          <Box sx={{ width: "100%", textAlign: "center" }}>
            <Button
              component={Link}
              href="/login"
              fullWidth
              sx={primaryButtonSx}
            >
              Back to Login
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
}

ForgotPasswordPage.noHeaderFooter = true;
