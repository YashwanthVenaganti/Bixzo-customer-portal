"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Alert,
  CircularProgress,
  LinearProgress,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Restaurant,
} from "@mui/icons-material";

import { authService, getApiErrorMessage } from "@/api/authService";
import { extractAccessToken } from "@/api/axios";
import CartStatusSnackbar from "@/components/CartStatusSnackbar";

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    height: "58px",
    borderRadius: "8px",
    backgroundColor: "rgba(20, 0, 5, 0.18)",
    color: "#FFFFFF",
    fontFamily: "Delight, sans-serif",
    fontSize: "12px",
    boxSizing: "border-box",
    transition: "background-color 0.2s ease, border-color 0.2s ease",
    mb: "15px !important",

    "& fieldset": {
      border: "0.5px solid #A7A7A7",
    },

    "&:hover": {
      backgroundColor: "#76000A",

      "& fieldset": {
        border: "0.5px solid #A7A7A7",
      },
    },

    "&.Mui-focused": {
      backgroundColor: "#76000A",

      "& fieldset": {
        border: "0.5px solid #A7A7A7",
      },
    },
  },

  "& .MuiOutlinedInput-input": {
    padding: "8px 12px !important",
    fontFamily: "Delight, sans-serif",
    fontWeight: 400,
    fontSize: "12px",
    lineHeight: "100%",
    color: "#FFFFFF",

    "&::placeholder": {
      color: "rgba(255,255,255,0.75)",
      opacity: 1,
      fontFamily: "Delight, sans-serif",
      fontWeight: 400,
      fontSize: "12px",
    },

    "&:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #76000A inset !important",
      WebkitTextFillColor: "#FFFFFF !important",
      caretColor: "#FFFFFF",
    },
  },

  "& .MuiInputAdornment-root": {
    marginRight: "8px",
  },
};

const noAutoFillHtmlInputProps = {
  autoComplete: "off",
  autoCorrect: "off",
  autoCapitalize: "off",
  spellCheck: false,
  "data-lpignore": "true",
  "data-1p-ignore": "true",
  "data-bwignore": "true",
  "data-form-type": "other",
};

const noAutoFillPasswordHtmlInputProps = {
  ...noAutoFillHtmlInputProps,
  autoComplete: "new-password",
};

const defaultTypographyStyles = {
  fontFamily: "Delight, sans-serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: "20px",
  lineHeight: "100%",
  letterSpacing: "0%",
  mb: "10px !important",
};

export default function RegistrationPage() {
  const router = useRouter();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
    subscribeNewsletter: true,
  });

  // Unlock fields on user focus/click so browsers do not auto-open saved-data popups
  const [unlockedFields, setUnlockedFields] = useState({
    fullName: false,
    phone: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const unlockField = (fieldKey) => {
    setUnlockedFields((prev) => (prev[fieldKey] ? prev : { ...prev, [fieldKey]: true }));
  };

  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: "", color: "" };

    let score = 0;

    if (pass.length >= 8) score += 25;
    if (/[A-Z]/.test(pass)) score += 25;
    if (/[0-9]/.test(pass)) score += 25;
    if (/[^A-Za-z0-9]/.test(pass)) score += 25;

    if (score <= 25)
      return { score, label: "Weak", color: "#f44336" };

    if (score <= 50)
      return { score, label: "Fair", color: "#ff9800" };

    if (score <= 75)
      return { score, label: "Good", color: "#DFB574" };

    return { score, label: "Strong & Secure", color: "#4caf50" };
  };

  const strength = calculatePasswordStrength(formData.password);

  const handleFieldValueChange = (fieldKey, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldKey]: value,
    }));

    if (errorMsg) setErrorMsg("");
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    if (!formData.phone.trim()) {
      setErrorMsg("Please enter your phone number.");
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setErrorMsg("Password should be at least 8 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match. Please re-enter.");
      return;
    }

    if (!formData.agreeTerms) {
      setErrorMsg(
        "Please agree to the Terms & Conditions and Privacy Policy."
      );
      return;
    }

    try {
      setLoading(true);

      const responseData = await authService.register({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        accountType: "CUSTOMER",
      });

      setSuccessMsg(
        responseData?.message ||
          "Account created successfully! Welcome to Bixzo."
      );

      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
      const nextRoute = extractAccessToken(responseData) ? "/" : "/login";
      redirectTimerRef.current = setTimeout(() => {
        router.push(nextRoute);
      }, 1500);
    } catch (err) {
      setErrorMsg(
        getApiErrorMessage(err, "Registration failed. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const labelStyles = {
    fontFamily: "Delight, sans-serif",
    fontSize: "11px",
    fontWeight: 400,
    color: "#FFFFFF",
    mb: "4px !important",
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        height: { xs: "auto", md: "auto" },
        "@supports (min-height: 100svh)": {
          minHeight: "100svh",
        },
        backgroundColor: "#FFF5F5",
        display: "flex",
        alignItems: "stretch",
        justifyContent: "center",
        overflow: { xs: "visible", md: "visible" },
        py: {
          xs: "20px !important",
          sm: "28px !important",
          md: "24px !important",
          lg: "32px !important",
        },
        px: {
          xs: "16px !important",
          sm: "28px !important",
          md: "36px !important",
          lg: "50px !important",
        },
        boxSizing: "border-box",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          width: "100%",
          p: "0 !important",
          display: "flex",
          alignItems: "stretch",
        }}
      >
        <Grid
          container
          columnSpacing={{ xs: 0, md: "10px", lg: "10px" }}
          rowSpacing={{ xs: 0, md: 0 }}
          alignItems="stretch"
          justifyContent="center"
          sx={{
            width: "100%",
            minHeight: { xs: "auto", md: "850px" },
          }}
        >
          <Grid
            size={{ xs: 0, md: 6 }}
            sx={{
              display: { xs: "none", md: "flex" },
              minWidth: 0,
              minHeight: { md: "850px" },
              alignItems: "stretch",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: "none",
                height: "100%",
                minHeight: { md: "850px" },
                mx: "auto",
                borderRadius: "16px",
                overflow: "hidden",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: {
                  md: "16px !important",
                  lg: "20px !important",
                },
                boxSizing: "border-box",

                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: "-50px !important",
                  width: "85%",
                  height: "100%",
                  backgroundImage: "url('/register-bg.svg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  zIndex: 0,
                },
              }}
            >
              <Box
                component="img"
                src="/register.svg"
                alt="Friends enjoying food"
                sx={{
                  width: "100%",
                  height: "100%",
                  minHeight: { md: "818px" },
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                  borderRadius: "14px",
                  position: "relative",
                  zIndex: 1,
                }}
              />
            </Box>
          </Grid>

          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              display: "flex",
              minWidth: 0,
              alignItems: "stretch",
              justifyContent: "center",
              minHeight: { xs: "auto", md: "850px" },
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: "none",
                minHeight: { xs: "auto", md: "850px" },
                height: "100%",
                mx: "auto",
                borderRadius: "16px",
                overflowY: { xs: "visible", md: "auto" },
                overflowX: "hidden",
                position: "relative",
                backgroundImage: "url('/registration-form-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                px: {
                  xs: "20px !important",
                  sm: "28px !important",
                  md: "28px !important",
                  lg: "34px !important",
                },
                py: {
                  xs: "24px !important",
                  sm: "26px !important",
                  md: "20px !important",
                  lg: "26px !important",
                },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
                "&::-webkit-scrollbar": {
                  width: "4px",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "rgba(255,255,255,0.25)",
                  borderRadius: "4px",
                },
                boxShadow: "0px 4px 55px 15px #D2D2D240",
              }}
            >
              <Box sx={{ mb: { xs: 2, md: 1.5, lg: 2 } }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: {
                      xs: "14px !important",
                      md: "10px !important",
                      lg: "14px !important",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      backgroundColor: "#850015",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Restaurant
                      sx={{
                        color: "#FFFFFF",
                        fontSize: "13px",
                      }}
                    />
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: {
                        xs: "14px",
                        md: "15px",
                        lg: "16px",
                      },
                      fontWeight: 400,
                      fontStyle: "normal",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      color: "#FFFFFF",
                    }}
                  >
                    Create Your Account
                  </Typography>
                </Box>

                <Typography
                  component="h1"
                  sx={{
                    fontFamily: "Alga, serif",
                    fontSize: {
                      xs: "22px",
                      sm: "28px",
                      md: "30px",
                      lg: "34px",
                    },
                    fontWeight: 400,
                    fontStyle: "normal",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#FFFFFF",
                    textTransform: "uppercase",
                    mb: "8px !important",
                  }}
                >
                  LET&apos;S GET STARTED!
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: {
                      xs: "12px",
                      sm: "13px",
                      lg: "14px",
                    },
                    fontWeight: 300,
                    fontStyle: "normal",
                    lineHeight: "125%",
                    letterSpacing: "0%",
                    color: "rgba(255,255,255,0.7)",
                    maxWidth: "100%",
                  }}
                >
                  Join us today by setting up your account and enjoy a
                  seamless, personalized experience with easy access to all
                  our services and features.
                </Typography>
              </Box>

              {errorMsg && (
                <Alert
                  severity="error"
                  sx={{
                    mb: "12px !important",
                    px: "14px !important",
                    py: "10px !important",
                    borderRadius: "8px",
                    backgroundColor: "rgba(211,47,47,0.18)",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    "& .MuiAlert-icon": {
                      mr: "10px !important",
                      py: "0px !important",
                      alignItems: "center",
                    },
                    "& .MuiAlert-message": {
                      py: "0px !important",
                    },
                  }}
                >
                  {errorMsg}
                </Alert>
              )}

              <Box
                component="form"
                onSubmit={handleSubmit}
                autoComplete="off"
                noValidate
                sx={{
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    mb: {
                      xs: "10px !important",
                      md: "8px !important",
                      lg: "10px !important",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      ...defaultTypographyStyles,
                      ...labelStyles,
                    }}
                  >
                    Full Name
                  </Typography>

                  <TextField
                    fullWidth
                    name="bixzo_reg_person"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      handleFieldValueChange("fullName", e.target.value)
                    }
                    onFocus={() => unlockField("fullName")}
                    onPointerDown={() => unlockField("fullName")}
                    placeholder="ex: john marcus"
                    autoComplete="off"
                    required
                    sx={textFieldStyles}
                    slotProps={{
                      htmlInput: {
                        ...noAutoFillHtmlInputProps,
                        readOnly: !unlockedFields.fullName,
                      },
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    mb: {
                      xs: "10px !important",
                      md: "8px !important",
                      lg: "10px !important",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      ...defaultTypographyStyles,
                      ...labelStyles,
                    }}
                  >
                    Phone Number
                  </Typography>

                  <TextField
                    fullWidth
                    name="bixzo_reg_contact_no"
                    type="text"
                    value={formData.phone}
                    onChange={(e) =>
                      handleFieldValueChange("phone", e.target.value)
                    }
                    onFocus={() => unlockField("phone")}
                    onPointerDown={() => unlockField("phone")}
                    placeholder="ex: +91 00023442"
                    autoComplete="off"
                    required
                    sx={textFieldStyles}
                    slotProps={{
                      htmlInput: {
                        ...noAutoFillHtmlInputProps,
                        readOnly: !unlockedFields.phone,
                      },
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    mb: {
                      xs: "10px !important",
                      md: "8px !important",
                      lg: "10px !important",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      ...defaultTypographyStyles,
                      ...labelStyles,
                    }}
                  >
                    Email Address
                  </Typography>

                  <TextField
                    fullWidth
                    name="bixzo_reg_mail_id"
                    type="text"
                    value={formData.email}
                    onChange={(e) =>
                      handleFieldValueChange("email", e.target.value)
                    }
                    onFocus={() => unlockField("email")}
                    onPointerDown={() => unlockField("email")}
                    placeholder="ex: john@gmail.com"
                    autoComplete="off"
                    required
                    sx={textFieldStyles}
                    slotProps={{
                      htmlInput: {
                        ...noAutoFillHtmlInputProps,
                        readOnly: !unlockedFields.email,
                      },
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    mb: {
                      xs: "10px !important",
                      md: "8px !important",
                      lg: "10px !important",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      ...defaultTypographyStyles,
                      ...labelStyles,
                    }}
                  >
                    Password
                  </Typography>

                  <TextField
                    fullWidth
                    name="bixzo_reg_secret"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) =>
                      handleFieldValueChange("password", e.target.value)
                    }
                    onFocus={() => unlockField("password")}
                    onPointerDown={() => unlockField("password")}
                    placeholder="Ex: ABCD@1234"
                    autoComplete="new-password"
                    required
                    sx={textFieldStyles}
                    slotProps={{
                      htmlInput: {
                        ...noAutoFillPasswordHtmlInputProps,
                        readOnly: !unlockedFields.password,
                      },
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword((prev) => !prev)}
                              edge="end"
                              size="small"
                              aria-label="Toggle password visibility"
                              sx={{
                                color: "rgba(255,255,255,0.7)",
                                padding: "6px",
                                mr: "10px !important",
                              }}
                            >
                              {showPassword ? (
                                <VisibilityOff sx={{ fontSize: 16 }} />
                              ) : (
                                <Visibility sx={{ fontSize: 16 }} />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />

                  {formData.password && (
                    <Box sx={{ mt: 0.75 }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 0.4,
                        }}
                      >
                        <Typography
                          sx={{
                            ...defaultTypographyStyles,
                            fontSize: "11px",
                            color: "rgba(255,255,255,0.65)",
                          }}
                        >
                          Password Strength
                        </Typography>

                        <Typography
                          sx={{
                            ...defaultTypographyStyles,
                            fontSize: "11px",
                            color: strength.color,
                          }}
                        >
                          {strength.label}
                        </Typography>
                      </Box>

                      <LinearProgress
                        variant="determinate"
                        value={strength.score}
                        sx={{
                          height: 4,
                          borderRadius: 3,
                          backgroundColor: "rgba(255,255,255,0.15)",
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: strength.color,
                          },
                        }}
                      />
                    </Box>
                  )}
                </Box>

                <Box
                  sx={{
                    mb: {
                      xs: "10px !important",
                      md: "8px !important",
                      lg: "10px !important",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      ...defaultTypographyStyles,
                      ...labelStyles,
                    }}
                  >
                    Confirm Password
                  </Typography>

                  <TextField
                    fullWidth
                    name="bixzo_reg_secret_verify"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleFieldValueChange("confirmPassword", e.target.value)
                    }
                    onFocus={() => unlockField("confirmPassword")}
                    onPointerDown={() => unlockField("confirmPassword")}
                    placeholder="Ex: ABCD@1234"
                    autoComplete="new-password"
                    required
                    sx={textFieldStyles}
                    slotProps={{
                      htmlInput: {
                        ...noAutoFillPasswordHtmlInputProps,
                        readOnly: !unlockedFields.confirmPassword,
                      },
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() =>
                                setShowConfirmPassword((prev) => !prev)
                              }
                              edge="end"
                              size="small"
                              aria-label="Toggle confirm password visibility"
                              sx={{
                                color: "rgba(255,255,255,0.7)",
                                padding: "6px",
                                mr: "10px !important",
                              }}
                            >
                              {showConfirmPassword ? (
                                <VisibilityOff sx={{ fontSize: 16 }} />
                              ) : (
                                <Visibility sx={{ fontSize: 16 }} />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Box>

                <FormControlLabel
                  sx={{
                    ml: "-5px !important",
                    mt: "2px !important",
                    mb: {
                      xs: "10px !important",
                      md: "8px !important",
                      lg: "12px !important",
                    },
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",

                    "& .MuiCheckbox-root": {
                      p: "5px",
                      transform: "translateY(-1px)",
                      alignSelf: "center",
                    },

                    "& .MuiFormControlLabel-label": {
                      display: "inline-flex",
                      alignItems: "center",
                      lineHeight: "1.4",
                    },
                  }}
                  control={
                    <Checkbox
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      size="small"
                      sx={{
                        color: "rgba(255,255,255,0.7)",
                        mb: "8px !important",
                        padding: "5px",
                        "&.Mui-checked": {
                          color: "#FFFFFF",
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      component="span"
                      sx={{
                        ...defaultTypographyStyles,
                        fontSize: {
                          xs: "12px",
                          sm: "13px",
                          lg: "14px",
                        },
                        color: "#FFFFFF",
                        lineHeight: "1.4",
                      }}
                    >
                      I agree to the{" "}
                      <Box
                        component={Link}
                        href="/terms-and-conditions"
                        sx={{
                          color: "#FFFFFF",
                          textDecoration: "underline",
                          cursor: "pointer",
                          "&:hover": {
                            color: "#FFFFFF",
                          },
                        }}
                      >
                        Terms &amp; Conditions
                      </Box>{" "}
                      and{" "}
                      <Box
                        component={Link}
                        href="/privacy-policy"
                        sx={{
                          color: "#FFFFFF",
                          textDecoration: "underline",
                          cursor: "pointer",
                          "&:hover": {
                            color: "#FFFFFF",
                          },
                        }}
                      >
                        Privacy Policy
                      </Box>
                      .
                    </Typography>
                  }
                />

                <Button
                  type="submit"
                  fullWidth
                  disabled={loading}
                  variant="contained"
                  sx={{
                    height: {
                      xs: "42px",
                      md: "40px",
                      lg: "42px",
                    },
                    borderRadius: "30px",
                    mt: "4px !important",
                    backgroundColor: "#850015",
                    color: "#FFFFFF",
                    ...defaultTypographyStyles,
                    fontSize: {
                      xs: "14px",
                      lg: "16px",
                    },
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#76000A",
                      boxShadow: "none",
                    },
                    "&.Mui-disabled": {
                      backgroundColor: "#B88A91",
                      color: "#FFFFFF",
                    },
                  }}
                >
                  {loading ? (
                    <CircularProgress size={18} sx={{ color: "#FFFFFF" }} />
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 0.5,
                  mt: {
                    xs: "12px !important",
                    md: "8px !important",
                    lg: "10px !important",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "11px",
                    color: "#FFFFFF",
                  }}
                >
                  Already Have an Account?
                </Typography>

                <Typography
                  component={Link}
                  href="/login"
                  sx={{
                    display: "inline-block",
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "12px", sm: "13px", md: "14px" },
                    fontWeight: 500,
                    color: "#FFFFFF !important",
                    WebkitTextFillColor: "#FFFFFF",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                    opacity: "1 !important",
                    visibility: "visible !important",
                    position: "relative",
                    zIndex: 2,
                    cursor: "pointer",
                    "&:visited, &:active": {
                      color: "#FFFFFF !important",
                      WebkitTextFillColor: "#FFFFFF",
                    },
                    "&:hover": {
                      color: "#F2C5C9 !important",
                      WebkitTextFillColor: "#F2C5C9",
                    },
                  }}
                >
                  Login
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <CartStatusSnackbar
        popup={{
          open: Boolean(successMsg),
          type: "success",
          message: successMsg,
        }}
        onClose={(_, reason) => {
          if (reason === "clickaway") return;
          setSuccessMsg("");
        }}
        fallbackRedirect="/registration"
      />
    </Box>
  );
}

RegistrationPage.noHeaderFooter = true;