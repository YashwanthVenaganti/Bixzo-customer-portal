"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  TextField,
  IconButton,
  InputAdornment,
  Alert,
  Snackbar,
  CircularProgress,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  ArrowForward,
  ArrowBack,
} from "@mui/icons-material";

import { authService, getApiErrorMessage } from "@/api/authService";

function getSafeRedirectTarget() {
  if (typeof window === "undefined") return "/";
  const params = new URLSearchParams(window.location.search);
  const redirect = params.get("redirect") || params.get("next");
  if (redirect && redirect.startsWith("/") && !redirect.startsWith("//")) {
    return redirect;
  }
  return "/";
}

export default function LoginPage() {
  const router = useRouter();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    usernameOrEmail: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const showSnackbar = (message, severity = "info") => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const handleCloseSnackbar = (_event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (snackbar.open && snackbar.severity === "error") {
      setSnackbar((prev) => ({ ...prev, open: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const identifier = formData.usernameOrEmail.trim();

    if (!identifier) {
      showSnackbar("Please enter your email address or phone number.", "error");
      return;
    }

    if (!formData.password) {
      showSnackbar("Please enter your password.", "error");
      return;
    }

    try {
      setLoading(true);

      await authService.login(identifier, formData.password);

      showSnackbar("Welcome back to BIXZO! Redirecting...", "success");

      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
      const targetPath = getSafeRedirectTarget();
      redirectTimerRef.current = setTimeout(() => {
        router.push(targetPath);
      }, 1200);
    } catch (err) {
      showSnackbar(
        getApiErrorMessage(err, "Invalid credentials. Please try again."),
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        height: { xs: "auto", md: "100vh" },
        minHeight: "100vh",
        "@supports (height: 100svh)": {
          height: { xs: "auto", md: "100svh" },
          minHeight: "100svh",
        },
        width: "100%",
        backgroundColor: "#FDF6F0",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "stretch",
        justifyContent: "center",
        px: {
          xs: "20px !important",
          sm: "35px !important",
          md: "36px !important",
          lg: "50px !important",
        },
        py: {
          xs: "35px !important",
          md: "24px !important",
          lg: "32px !important",
        },
        boxSizing: "border-box",
        overflow: { xs: "visible", md: "hidden" },
      }}
    >
      <Button
        onClick={handleBack}
        startIcon={<ArrowBack sx={{ fontSize: "16px !important" }} />}
        sx={{
          position: "absolute",
          top: { xs: "16px", sm: "22px", md: "24px", lg: "32px" },
          right: { xs: "20px", sm: "35px", md: "36px", lg: "50px" },
          zIndex: 10,
          height: { xs: "36px", md: "40px" },
          px: "16px !important",
          borderRadius: "44px",
          backgroundColor: "#590018",
          color: "#FFFFFF !important",
          fontFamily: "Alga, serif",
          fontSize: { xs: "13px", md: "14px" },
          fontWeight: 400,
          textTransform: "none",
          boxShadow: "0 4px 14px rgba(89, 0, 24, 0.16)",
          transition: "all 0.25s ease",
          "&:hover": {
            backgroundColor: "#75001F",
            transform: "translateX(-2px)",
          },
        }}
      >
        Back
      </Button>

      <Container
        maxWidth={false}
        sx={{
          width: "100%",
          height: { xs: "auto", md: "100%" },
          p: "0 !important",
          display: "flex",
          alignItems: "stretch",
        }}
      >
        <Grid
          container
          spacing={{ xs: 0, md: 4, lg: 6 }}
          sx={{
            alignItems: "stretch",
            justifyContent: "center",
            width: "100%",
            height: { xs: "auto", md: "100%" },
          }}
        >
          <Grid
            size={{ xs: 0, md: 5 }}
            sx={{
              display: { xs: "none", md: "flex" },
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: { md: "440px", lg: "500px", xl: "540px" },
                height: "100%",
                mx: "auto",
                borderRadius: "16px",
                overflow: "hidden",
                backgroundColor: "#420008",
                backgroundImage: "url('/section4.svg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                boxSizing: "border-box",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  height: { md: "58%", lg: "60%" },
                  flexShrink: 0,
                  px: "14px !important",
                  pt: "14px !important",
                  position: "relative",
                  zIndex: 1,
                  boxSizing: "border-box",
                }}
              >
                <Box
                  component="img"
                  src="/login-food.svg"
                  alt="BIXZO snack collection"
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",
                    objectPosition: "center",
                    borderRadius: "12px",
                  }}
                />
              </Box>

              <Box
                sx={{
                  width: "100%",
                  flex: 1,
                  minHeight: 0,
                  backgroundImage: "url('/login-card-bg.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "top center",
                  backgroundRepeat: "no-repeat",
                  px: { md: "24px !important", lg: "28px !important" },
                  pt: { md: "24px !important", lg: "32px !important" },
                  pb: { md: "24px !important", lg: "28px !important" },
                  color: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  boxSizing: "border-box",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontFamily: "Alga, serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: { md: "22px", lg: "26px" },
                      lineHeight: "105%",
                      letterSpacing: "0%",
                      textTransform: "uppercase",
                      color: "#FFFFFF",
                      mb: "10px !important",
                    }}
                  >
                    NEW TO BIXZO?
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontWeight: 300,
                      fontStyle: "normal",
                      fontSize: { md: "14px", lg: "15px" },
                      lineHeight: "135%",
                      letterSpacing: "0%",
                      color: "rgba(255,255,255,0.9)",
                      maxWidth: "380px",
                    }}
                  >
                    Create an account to explore our snack boxes, build your
                    own MIXZO combinations and manage your orders.
                  </Typography>
                </Box>

                <Button
                  component={Link}
                  href="/registration"
                  variant="outlined"
                  endIcon={<ArrowForward />}
                  sx={{
                    width: "100%",
                    maxWidth: "256px",
                    minWidth: { md: "220px", lg: "256px" },
                    height: { md: "50px", lg: "56px" },
                    borderRadius: "8px",
                    borderWidth: "0.5px",
                    borderColor: "rgba(255,255,255,0.65)",
                    color: "#FFFFFF",
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: { md: "15px", lg: "16px" },
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    textTransform: "none",
                    px: "20px !important",
                    mt: "16px !important",
                    justifyContent: "space-between",
                    "& .MuiButton-endIcon": {
                      marginLeft: "auto",
                    },
                    "&:hover": {
                      borderWidth: "0.5px",
                      borderColor: "#FFFFFF",
                      backgroundColor: "rgba(255,255,255,0.08)",
                    },
                  }}
                >
                  Create An Account
                </Button>
              </Box>
            </Box>
          </Grid>

          <Grid
            size={{ xs: 12, md: 7 }}
            sx={{
              display: "flex",
              alignItems: "center",
              height: { xs: "auto", md: "100%" },
            }}
          >
            <Box
              sx={{
                width: "100%",
                mx: "auto",
                textAlign: "left !important",
                px: {
                  xs: "0px !important",
                  sm: "15px !important",
                  md: "10px !important",
                },
                pt: { xs: "36px !important", md: "0px !important" },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 300,
                  fontStyle: "normal",
                  fontSize: { xs: "14px", sm: "16px" },
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#555555",
                  textAlign: "left !important",
                  mb: "10px !important",
                  mt: { xs: "20px !important", md: "0px !important" },
                }}
              >
                Login to your BIXZO account now
              </Typography>

              <Typography
                component="h1"
                sx={{
                  fontFamily: "Alga, serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: {
                    xs: "24px",
                    sm: "30px",
                    md: "34px",
                    lg: "38px",
                  },
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#171717",
                  textTransform: "uppercase",
                  textAlign: "left !important",
                  mb: {
                    xs: "24px !important",
                    md: "22px !important",
                    lg: "28px !important",
                  },
                }}
              >
                WELCOME BACK!, GOOD TO SEE YOU AGAIN.
              </Typography>

              <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                sx={{
                  width: "100%",
                  maxWidth: { xs: "100%", sm: "500px" },
                  textAlign: "left !important",
                }}
              >
                <Box sx={{ mb: "18px !important", textAlign: "left !important" }}>
                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#222222",
                      textAlign: "left !important",
                      mb: "8px !important",
                    }}
                  >
                    Email Address / Phone Number
                  </Typography>

                  <TextField
                    fullWidth
                    name="usernameOrEmail"
                    value={formData.usernameOrEmail}
                    onChange={handleChange}
                    placeholder="example@gmail.com"
                    autoComplete="off"
                    required
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: "48px",
                        borderRadius: "6px",
                        backgroundColor: "#FFFFFF",
                        fontFamily: "Delight, sans-serif",
                        paddingLeft: "0px !important",
                        paddingRight: "0px !important",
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
                        padding: "12px 16px !important",
                        color: "#222222",
                        "&:-webkit-autofill": {
                          WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
                          WebkitTextFillColor: "#222222",
                        },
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
                    }}
                    slotProps={{
                      htmlInput: {
                        autoComplete: "off",
                        autoCorrect: "off",
                        autoCapitalize: "off",
                        spellCheck: false,
                        "data-lpignore": "true",
                        "data-form-type": "other",
                      },
                    }}
                  />
                </Box>

                <Box sx={{ mb: "12px !important", textAlign: "left !important" }}>
                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#222222",
                      textAlign: "left !important",
                      mb: "8px !important",
                    }}
                  >
                    Password
                  </Typography>

                  <TextField
                    fullWidth
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    autoComplete="new-password"
                    required
                    size="small"
                    sx={{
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
                        "&:-webkit-autofill": {
                          WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
                          WebkitTextFillColor: "#222222",
                        },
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
                    }}
                    slotProps={{
                      htmlInput: {
                        autoComplete: "new-password",
                        autoCorrect: "off",
                        autoCapitalize: "off",
                        spellCheck: false,
                        "data-lpignore": "true",
                        "data-form-type": "other",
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
                                padding: "8px",
                                marginRight: "2px",
                                color: "#777777",
                              }}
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

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: "24px !important",
                  }}
                >
                  <Typography
                    component={Link}
                    href="/forgot-password"
                    sx={{
                      fontFamily: "Montserrat, sans-serif !important",
                      fontSize: "11px",
                      color: "#333333 !important",
                      WebkitTextFillColor: "#333333",
                      textDecoration: "underline",
                      cursor: "pointer",

                      "&:link, &:visited, &:active": {
                        color: "#333333 !important",
                        WebkitTextFillColor: "#333333",
                        textDecoration: "underline",
                      },

                      "&:hover": {
                        color: "#550011 !important",
                        WebkitTextFillColor: "#550011",
                      },
                    }}
                  >
                    Forgot password?
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: "center",
                    gap: "12px",
                    width: "100%",
                  }}
                >
                  <Button
                    type="submit"
                    fullWidth
                    disabled={loading}
                    variant="contained"
                    sx={{
                      height: "48px",
                      borderRadius: "30px",
                      backgroundColor: "#850015",
                      color: "#FFFFFF",
                      fontFamily: "Alga, serif",
                      fontSize: "16px",
                      fontWeight: 400,
                      textTransform: "none",
                      boxShadow: "none",
                      "&:hover": {
                        backgroundColor: "#550011",
                        boxShadow: "none",
                      },
                      "&.Mui-disabled": {
                        backgroundColor: "#B88A91",
                        color: "#FFFFFF",
                      },
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={22} sx={{ color: "#FFFFFF" }} />
                    ) : (
                      "Login"
                    )}
                  </Button>

                  <Button
                    component={Link}
                    href="/registration"
                    fullWidth
                    variant="outlined"
                    sx={{
                      height: "48px",
                      borderRadius: "30px",
                      border: "1px solid #850015",
                      backgroundColor: "transparent",
                      color: "#850015 !important",
                      fontFamily: "Alga, serif",
                      fontSize: "16px",
                      fontWeight: 400,
                      textTransform: "none",
                      textDecoration: "none",
                      boxShadow: "none",

                      "&:hover": {
                        border: "1px solid #550011",
                        backgroundColor: "#550011",
                        color: "#FFFFFF !important",
                        boxShadow: "none",
                      },

                      "&:hover .MuiButton-label": {
                        color: "#FFFFFF !important",
                      },

                      "&:visited": {
                        color: "#850015",
                      },
                    }}
                  >
                    Create Account
                  </Button>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            width: "auto",
            minWidth: "280px",
            maxWidth: "450px",
            height: "auto",
            minHeight: "50px",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            borderRadius: "6px",
            px: "10px",
            py: "0px",
            fontFamily: "Delight, sans-serif",
            fontSize: "14px",
            lineHeight: "30px",
            boxShadow: "0 10px 28px rgba(53, 0, 6, 0.2)",

            "& .MuiAlert-icon": {
              fontSize: "16px",
              py: 0,
              mr: "8px",
              alignItems: "center",
            },

            "& .MuiAlert-message": {
              padding: 0,
              display: "flex",
              alignItems: "center",
            },

            "& .MuiAlert-action": {
              padding: 0,
              marginRight: 0,
              alignItems: "center",
            },

            "& .MuiAlert-action .MuiIconButton-root": {
              padding: "2px",
            },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

LoginPage.noHeaderFooter = true;