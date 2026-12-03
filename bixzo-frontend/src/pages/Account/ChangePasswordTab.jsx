"use client";

import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  LinearProgress,
  TextField,
  Typography,
} from "@mui/material";
import {
  LockOutlined,
  SecurityOutlined,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { authService, getApiErrorMessage } from "@/api/authService";
import {
  BORDER_COLOR,
  CORMORANT,
  DARK_MAROON,
  INK,
  MUTED,
  PRIMARY,
  SOFT_CREAM,
  SOURCE_SERIF,
  cardStyles,
  fieldStyles,
  labelStyles,
  primaryButtonStyles,
} from "./accountStyles";

function calculatePasswordStrength(pass) {
  if (!pass) return { score: 0, label: "", color: "#E8E1E1" };
  let score = 0;
  if (pass.length >= 8) score += 25;
  if (/[A-Z]/.test(pass)) score += 25;
  if (/[0-9]/.test(pass)) score += 25;
  if (/[^A-Za-z0-9]/.test(pass)) score += 25;

  if (score <= 25) return { score, label: "Weak", color: "#DC2626" };
  if (score <= 50) return { score, label: "Fair", color: "#D97706" };
  if (score <= 75) return { score, label: "Good", color: "#CA8A04" };
  return { score, label: "Strong & Secure", color: "#16A34A" };
}

export default function ChangePasswordTab({ showToast, onPasswordChanged }) {
  const [formData, setFormData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const strength = calculatePasswordStrength(formData.new_password);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const next = {};
    const { current_password, new_password, confirm_password } = formData;

    if (!current_password || current_password.length < 1) {
      next.current_password = "Current password is required.";
    } else if (current_password.length > 128) {
      next.current_password = "Current password cannot exceed 128 characters.";
    }

    if (!new_password || new_password.length < 8) {
      next.new_password = "New password must be at least 8 characters.";
    } else if (new_password.length > 128) {
      next.new_password = "New password cannot exceed 128 characters.";
    } else if (new_password === current_password) {
      next.new_password =
        "New password must be different from your current password.";
    }

    if (confirm_password !== new_password) {
      next.confirm_password = "Passwords do not match.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    try {
      setSubmitting(true);
      const res = await authService.changePassword({
        current_password: formData.current_password,
        new_password: formData.new_password,
      });

      const successMessage =
        res?.message ||
        "Password changed successfully. Please log in again.";
      setFormData({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });
      onPasswordChanged?.(successMessage);
    } catch (err) {
      showToast?.(
        getApiErrorMessage(err, "Unable to change password. Please try again."),
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Grid container spacing={{ xs: 2.5, md: 3.5 }} alignItems="stretch">
      <Grid size={{ xs: 12, md: 5 }}>
        <Box
          sx={{
            ...cardStyles,
            backgroundColor: SOFT_CREAM,
            borderColor: "#E5D3C4",
            p: {
              xs: "24px 20px !important",
              sm: "30px 28px !important",
              md: "34px 32px !important",
            },
            height: "100%",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "22px",
          }}
        >
          <Box>
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: "14px",
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #EBD9CE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: "18px !important",
              }}
            >
              <SecurityOutlined sx={{ color: PRIMARY, fontSize: 26 }} />
            </Box>

            <Typography
              sx={{
                fontFamily: CORMORANT,
                fontSize: { xs: "24px", md: "28px" },
                fontWeight: 500,
                color: DARK_MAROON,
                textTransform: "uppercase",
                lineHeight: 1.15,
              }}
            >
              Password & Session Security
            </Typography>

            <Typography
              sx={{
                fontFamily: SOURCE_SERIF,
                fontSize: "15px",
                color: "#4F3F41",
                lineHeight: 1.6,
                mt: "12px !important",
              }}
            >
              Choose a strong password that you do not reuse on other websites.
            </Typography>

            <Box
              component="ul"
              sx={{
                mt: "18px !important",
                mb: "0px !important",
                pl: "20px !important",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontFamily: SOURCE_SERIF,
                fontSize: "14.5px",
                color: "#4F3F41",
              }}
            >
              <li>Minimum 8 characters, maximum 128 characters.</li>
              <li>Must be different from your current password.</li>
              <li>Mix uppercase letters, numbers, and symbols for strength.</li>
            </Box>
          </Box>

          <Alert
            severity="info"
            icon={<LockOutlined sx={{ color: PRIMARY }} />}
            sx={{
              backgroundColor: "#FFFFFF",
              border: `1.5px solid ${BORDER_COLOR}`,
              borderRadius: "12px",
              p: "14px 16px !important",
              color: INK,
              fontFamily: SOURCE_SERIF,
              fontSize: "13.5px",
              lineHeight: 1.55,
            }}
          >
            For your protection, changing your password signs out all active
            sessions. You will be redirected to log in again immediately.
          </Alert>
        </Box>
      </Grid>

      <Grid size={{ xs: 12, md: 7 }}>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{
            ...cardStyles,
            p: {
              xs: "24px 20px !important",
              sm: "30px 32px !important",
              md: "34px 38px !important",
            },
            height: "100%",
            boxSizing: "border-box",
          }}
        >
          <Typography
            sx={{
              fontFamily: CORMORANT,
              fontSize: { xs: "24px", md: "28px" },
              fontWeight: 500,
              color: INK,
              textTransform: "uppercase",
              lineHeight: 1.1,
              mb: "18px !important",
            }}
          >
            Update Your Password
          </Typography>

          <Divider sx={{ borderColor: BORDER_COLOR, mb: "24px !important" }} />

          <Box sx={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <Box>
              <Typography sx={labelStyles}>Current Password</Typography>
              <TextField
                fullWidth
                size="small"
                type={showCurrent ? "text" : "password"}
                placeholder="Enter current password"
                autoComplete="current-password"
                value={formData.current_password}
                onChange={(e) =>
                  handleChange("current_password", e.target.value)
                }
                error={Boolean(errors.current_password)}
                helperText={errors.current_password || ""}
                sx={fieldStyles}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setShowCurrent((prev) => !prev)}
                          aria-label="Toggle current password visibility"
                          sx={{ color: MUTED }}
                        >
                          {showCurrent ? (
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

            <Box>
              <Typography sx={labelStyles}>New Password</Typography>
              <TextField
                fullWidth
                size="small"
                type={showNew ? "text" : "password"}
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                value={formData.new_password}
                onChange={(e) => handleChange("new_password", e.target.value)}
                error={Boolean(errors.new_password)}
                helperText={errors.new_password || ""}
                sx={fieldStyles}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setShowNew((prev) => !prev)}
                          aria-label="Toggle new password visibility"
                          sx={{ color: MUTED }}
                        >
                          {showNew ? (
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

              {formData.new_password && (
                <Box sx={{ mt: "10px !important" }}>
                  <LinearProgress
                    variant="determinate"
                    value={strength.score}
                    sx={{
                      height: 6,
                      borderRadius: 4,
                      backgroundColor: "#EFE6E7",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: strength.color,
                      },
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: SOURCE_SERIF,
                      fontSize: "12.5px",
                      color: strength.color,
                      mt: "6px !important",
                    }}
                  >
                    Password strength: {strength.label}
                  </Typography>
                </Box>
              )}
            </Box>

            <Box>
              <Typography sx={labelStyles}>Confirm New Password</Typography>
              <TextField
                fullWidth
                size="small"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter new password"
                autoComplete="new-password"
                value={formData.confirm_password}
                onChange={(e) =>
                  handleChange("confirm_password", e.target.value)
                }
                error={Boolean(errors.confirm_password)}
                helperText={errors.confirm_password || ""}
                sx={fieldStyles}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setShowConfirm((prev) => !prev)}
                          aria-label="Toggle confirm password visibility"
                          sx={{ color: MUTED }}
                        >
                          {showConfirm ? (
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

            <Box sx={{ pt: "8px !important" }}>
              <Button
                type="submit"
                disabled={submitting}
                sx={{
                  ...primaryButtonStyles,
                  minWidth: "200px",
                }}
              >
                {submitting ? (
                  <CircularProgress size={20} sx={{ color: "#FFFFFF" }} />
                ) : (
                  "Change Password"
                )}
              </Button>
            </Box>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}