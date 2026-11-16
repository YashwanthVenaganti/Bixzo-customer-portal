
"use client";

import React, { useState } from "react";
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
  CircularProgress,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  ArrowForward,
} from "@mui/icons-material";

import { authService } from "@/api/authService";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    usernameOrEmail: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.usernameOrEmail.trim()) {
      setErrorMsg("Please enter your email address or phone number.");
      return;
    }

    if (!formData.password) {
      setErrorMsg("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      await authService.login(
        formData.usernameOrEmail,
        formData.password
      );

      setSuccessMsg("Welcome back to BIXZO! Redirecting...");

      setTimeout(() => {
        router.push("/");
      }, 1200);
    } catch (err) {
      setErrorMsg(
        err.message || "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage:"url('/login.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: "20px !important", sm: "35px !important", md: "50px !important" },
        py: { xs: "35px !important", md: "50px !important" },
      }}
    >
      <Container
        maxWidth={false}
        sx={{

          width: "100%",
          p: "0 !important",
        }}
      >
        <Grid
          container
          spacing={{ xs: 0, md: 5 }}
          alignItems="center"
          justifyContent="center"
        >


          <Grid size={{ xs: 0, md: 5 }}>
            <Box
              sx={{
                width: "100%",
                maxWidth: { xs: "420px", md: "100%" },
                minHeight: { xs: "430px", sm: "500px", md: "520px" },
                mx: "auto",
                borderRadius: "12px",
                overflow: "hidden",


                backgroundImage: "url('/section4.svg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",

                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >

              <Box
                sx={{
                  width: "100%",
                  height: { xs: "250px", sm: "300px", md: "320px" },
                  flexShrink: 0,
                  px: "10px !important",
                  pt: "10px !important",
                  position: "relative",
                  zIndex: 1,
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
                    borderRadius: "10px",
                  }}
                />
              </Box>


              <Box
                sx={{
                  width: "100%",
                  flex: 1,
                  backgroundImage: "url('/login-card-bg.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  px: { xs: "18px !important", sm: "20px !important" },
                  pt: { xs: "28px !important", sm: "35px !important" },
                  pb: { xs: "18px !important", sm: "28px !important" },
                  color: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: { xs: "28px", sm: "34px", md: "40px" },
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    textTransform: "uppercase",
                    color: "#FFFFFF",
                    mb: "8px !important",
                  }}
                >
                  NEW TO BIXZO?
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontStyle: "normal",
                    fontSize: { xs: "13px", sm: "14px", md: "16px" },
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#FFFFFF",

                    mb: "18px !important",
                  }}
                >
                  Create an account to explore our snack boxes, build your
                  own MIXZO combinations and manage your orders.
                </Typography>

                <Button
                  component={Link}
                  href="/registration"
                  variant="outlined"
                  endIcon={<ArrowForward />}
                  sx={{
                    width: { xs: "100%", sm: "256px" },
                    maxWidth: "256px",
                    minWidth: "256px",
                    height: "58px",
                    borderRadius: "8px",
                    borderWidth: "0.5px",
                    borderColor: "rgba(255,255,255,0.65)",
                    color: "#FFFFFF",
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    textTransform: "none",
                    px: "20px !important",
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



          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                width: "100%",

                mx: "auto",
                px: { xs: "0px !important", sm: "15px !important", md: "10px !important" },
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
                  mb: "10px !important",
                  mt: "40px !important"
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
                    xs: "36px",
                    sm: "48px",
                    md: "64px",
                  },
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#171717",
                  textTransform: "uppercase",
                  mb: "28px !important",
                }}
              >
                WELCOME BACK!, GOOD TO SEE YOU AGAIN.
              </Typography>

              {errorMsg && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {errorMsg}
                </Alert>
              )}

              {successMsg && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  {successMsg}
                </Alert>
              )}

              <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                sx={{
                  width: "100%",
                  maxWidth: { xs: "100%", sm: "500px" },
                 
                }}
              >
                {/* Email / Phone Number */}
                <Box sx={{ mb: "20px !important" }}>
                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#222222",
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
                    autoComplete="username"
                    required
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: "48px",
                        borderRadius: "6px",
                        backgroundColor: "#FFFFFF",
                        fontFamily: "Delight, sans-serif",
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
                        fontFamily: "Delight, sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        padding: "12px 16px",
                        color: "#222222",
                      },
                      "& .MuiOutlinedInput-input::placeholder": {
                        fontFamily: "Delight, sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "#AAAAAA",
                        opacity: 1,
                      },
                    }}
                  />
                </Box>

                {/* Password */}
                <Box sx={{ mb: "12px !important" }}>
                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#222222",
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
                    autoComplete="current-password"
                    required
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: "48px",
                        borderRadius: "6px",
                        backgroundColor: "#FFFFFF",
                        fontFamily: "Delight, sans-serif",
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
                        fontFamily: "Delight, sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        padding: "12px 16px",
                        color: "#222222",
                      },
                      "& .MuiOutlinedInput-input::placeholder": {
                        fontFamily: "Delight, sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "#AAAAAA",
                        opacity: 1,
                        marginLeft: "20px !important"
                      },
                      "& .MuiInputAdornment-root": {
                        marginRight: "8px !important",
                        marginLeft: "20px !important"
                      },
                    }}
                    slotProps={{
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

                {/* Forgot Password */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: "28px !important",
                  }}
                >
                  <Typography
                    component={Link}
                    href="/forgot-password"
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "11px",
                      color: "#333333",
                      textDecoration: "underline",
                      "&:hover": {
                        color: "#550011",
                      },
                    }}
                  >
                    Forgot password?
                  </Typography>
                </Box>

                {/* Login Button */}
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
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

LoginPage.noHeaderFooter = true;
