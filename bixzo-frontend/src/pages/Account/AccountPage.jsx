"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Snackbar,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  AccountCircleOutlined,
  LocationOnOutlined,
  LockOutlined,
  LogoutOutlined,
  PersonOutlined,
  ReceiptLongOutlined,
} from "@mui/icons-material";
import { authService, getApiErrorMessage } from "@/api/authService";
import { AUTH_CHANGE_EVENT, getStoredAuthToken } from "@/api/axios";
import {
  BG,
  BORDER_COLOR,
  CORMORANT,
  DARK_MAROON,
  GOLD_ACCENT,
  INK,
  MUTED,
  PRIMARY,
  SOFT_CREAM,
  SOFT_ROSE,
  SOURCE_SERIF,
  cardStyles,
  extractPayload,
  primaryButtonStyles,
  secondaryButtonStyles,
} from "./accountStyles";
import ProfileTab from "./ProfileTab";
import AddressesTab from "./AddressesTab";
import OrdersTab from "./OrdersTab";
import ChangePasswordTab from "./ChangePasswordTab";

const TABS = [
  {
    id: "profile",
    label: "Account Details",
    icon: <PersonOutlined sx={{ fontSize: 20 }} />,
  },
  {
    id: "addresses",
    label: "Saved Addresses",
    icon: <LocationOnOutlined sx={{ fontSize: 20 }} />,
  },
  {
    id: "orders",
    label: "My Orders",
    icon: <ReceiptLongOutlined sx={{ fontSize: 20 }} />,
  },
  {
    id: "password",
    label: "Change Password",
    icon: <LockOutlined sx={{ fontSize: 20 }} />,
  },
];

const VALID_TAB_IDS = new Set(TABS.map((t) => t.id));

export default function AccountPage() {
  const router = useRouter();
  const redirectTimerRef = useRef(null);

  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedTab, setSelectedTab] = useState(null);

  const queryTab = String(router.query?.tab || "").toLowerCase();
  const activeTab =
    selectedTab || (VALID_TAB_IDS.has(queryTab) ? queryTab : "profile");

  const [user, setUser] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  const showToast = useCallback((message, severity = "info") => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  }, []);

  const handleCloseSnackbar = (_event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleAuthExpired = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    showToast("Your session has expired. Please log in again.", "error");
  }, [showToast]);

  const loadAccountDetails = useCallback(async () => {
    try {
      setProfileLoading(true);
      setProfileError("");
      const res = await authService.getMe();
      const payload = extractPayload(res);
      const resolvedUser = payload?.user || payload || null;
      setUser(resolvedUser);
    } catch (err) {
      if (err?.response?.status === 401) {
        handleAuthExpired();
        return;
      }
      setProfileError(
        getApiErrorMessage(err, "Failed to load account details.")
      );
    } finally {
      setProfileLoading(false);
    }
  }, [handleAuthExpired]);

  useEffect(() => {
    const syncAuthAndFetch = () => {
      const hasToken = Boolean(getStoredAuthToken());
      setIsAuthenticated(hasToken);
      setAuthChecked(true);

      if (hasToken) {
        const cachedUser = authService.getCurrentUser();
        if (cachedUser) {
          setUser(cachedUser);
        }
        loadAccountDetails();
      } else {
        setUser(null);
      }
    };

    syncAuthAndFetch();
    window.addEventListener("storage", syncAuthAndFetch);
    window.addEventListener(AUTH_CHANGE_EVENT, syncAuthAndFetch);

    return () => {
      window.removeEventListener("storage", syncAuthAndFetch);
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuthAndFetch);
    };
  }, [loadAccountDetails]);

  const handleTabChange = (_event, nextTab) => {
    setSelectedTab(nextTab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", nextTab);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    try {
      setLoggingOut(true);
      await authService.logout();
      showToast("Signed out successfully.", "success");
      router.push("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  const handlePasswordChanged = (message) => {
    showToast(
      message || "Password changed successfully. Please log in again.",
      "success"
    );
    setIsAuthenticated(false);
    setUser(null);

    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }
    redirectTimerRef.current = setTimeout(() => {
      router.push("/login?redirect=/account");
    }, 1600);
  };

  const firstName = user?.first_name || "";

  return (
    <>
      <Head>
        <title>My Account | BIXZO</title>
        <meta
          name="description"
          content="Manage your BIXZO account details, saved delivery addresses, recent orders, and password."
        />
      </Head>

      <Box
        component="section"
        sx={{
          width: "100%",
          minHeight: "calc(100vh - 100px)",
          backgroundColor: BG,
          mt: { xs: "70px !important", md: "100px !important" },
          pt: { xs: "32px !important", sm: "44px !important", md: "56px !important" },
          pb: { xs: "56px !important", md: "88px !important" },
          boxSizing: "border-box",
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            width: "100%",
            maxWidth: "1220px",
            mx: "auto !important",
            px: {
              xs: "16px !important",
              sm: "28px !important",
              md: "36px !important",
            },
            boxSizing: "border-box",
          }}
        >
          {!authChecked ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                py: "104px !important",
              }}
            >
              <CircularProgress sx={{ color: PRIMARY }} />
            </Box>
          ) : !isAuthenticated ? (
            <Box
              sx={{
                ...cardStyles,
                maxWidth: "580px",
                mx: "auto !important",
                my: { xs: "32px !important", md: "56px !important" },
                p: { xs: "32px 24px !important", sm: "48px 44px !important" },
                textAlign: "center",
                borderTop: `4px solid ${PRIMARY}`,
              }}
            >
              <Box
                sx={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  backgroundColor: SOFT_ROSE,
                  border: "1.5px solid #F0C2CA",
                  color: PRIMARY,
                  display: "grid",
                  placeItems: "center",
                  mx: "auto !important",
                  mb: "20px !important",
                }}
              >
                <AccountCircleOutlined sx={{ fontSize: 36 }} />
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontFamily: CORMORANT,
                  fontSize: { xs: "28px", sm: "36px" },
                  fontWeight: 500,
                  color: DARK_MAROON,
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                }}
              >
                Access Your BIXZO Account
              </Typography>

              <Typography
                sx={{
                  fontFamily: SOURCE_SERIF,
                  fontSize: "15px",
                  color: MUTED,
                  lineHeight: 1.6,
                  mt: "12px !important",
                  mb: "30px !important",
                }}
              >
                Please log in to view your account details, manage saved
                addresses, check your recent orders, or update your password.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "center",
                  gap: "14px",
                }}
              >
                <Button
                  component={Link}
                  href="/login?redirect=/account"
                  sx={primaryButtonStyles}
                >
                  Login to Account
                </Button>
                <Button
                  component={Link}
                  href="/registration"
                  sx={secondaryButtonStyles}
                >
                  Create Account
                </Button>
              </Box>
            </Box>
          ) : (
            <>
              {/* Account Page Header Banner */}
              <Box
                sx={{
                  ...cardStyles,
                  backgroundColor: SOFT_CREAM,
                  borderColor: "#E5D2C3",
                  p: {
                    xs: "22px 20px !important",
                    sm: "28px 32px !important",
                    md: "34px 40px !important",
                  },
                  mb: { xs: "24px !important", md: "32px !important" },
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: "20px",
                }}
              >
                <Box>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      mb: "10px !important",
                    }}
                  >
                    <Box
                      sx={{
                        width: "32px",
                        height: "2.5px",
                        backgroundColor: GOLD_ACCENT,
                        borderRadius: "2px",
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: SOURCE_SERIF,
                        fontSize: "12px",
                        fontWeight: 600,
                        color: PRIMARY,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                      }}
                    >
                      BIXZO Member Portal
                    </Typography>
                  </Box>

                  <Typography
                    component="h1"
                    sx={{
                      fontFamily: CORMORANT,
                      fontSize: { xs: "30px", sm: "38px", md: "44px" },
                      fontWeight: 500,
                      color: INK,
                      lineHeight: 1.05,
                      textTransform: "uppercase",
                    }}
                  >
                    {firstName ? `Welcome Back, ${firstName}` : "My Account"}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: SOURCE_SERIF,
                      fontSize: { xs: "14px", sm: "15.5px" },
                      color: "#5A4A4C",
                      mt: "8px !important",
                      lineHeight: 1.5,
                    }}
                  >
                    Manage your profile, delivery addresses, orders, and account
                    security in one place.
                  </Typography>
                </Box>

                <Button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  startIcon={
                    loggingOut ? (
                      <CircularProgress size={16} sx={{ color: PRIMARY }} />
                    ) : (
                      <LogoutOutlined />
                    )
                  }
                  sx={{
                    ...secondaryButtonStyles,
                    backgroundColor: "#FFFFFF",
                    flexShrink: 0,
                    alignSelf: { xs: "stretch", sm: "center" },
                  }}
                >
                  {loggingOut ? "Signing Out..." : "Sign Out"}
                </Button>
              </Box>

              {/* Navigation Tabs Pill Bar */}
              <Box
                sx={{
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${BORDER_COLOR}`,
                  borderRadius: "16px",
                  p: { xs: "8px !important", md: "10px !important" },
                  mb: { xs: "26px !important", md: "34px !important" },
                  boxShadow: "0 6px 22px rgba(79, 21, 36, 0.05)",
                }}
              >
                <Tabs
                  value={activeTab}
                  onChange={handleTabChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  allowScrollButtonsMobile
                  TabIndicatorProps={{ style: { display: "none" } }}
                  sx={{
                    minHeight: "48px",
                    "& .MuiTabs-flexContainer": {
                      gap: "10px",
                    },
                  }}
                >
                  {TABS.map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                      <Tab
                        key={tab.id}
                        value={tab.id}
                        icon={tab.icon}
                        iconPosition="start"
                        label={tab.label}
                        sx={{
                          minHeight: "46px",
                          borderRadius: "12px",
                          px: { xs: "18px !important", md: "26px !important" },
                          py: "10px !important",
                          fontFamily: CORMORANT,
                          fontSize: { xs: "16px", md: "18px" },
                          fontWeight: 600,
                          letterSpacing: "0.02em",
                          textTransform: "none",
                          border: selected
                            ? `1px solid ${PRIMARY}`
                            : "1px solid transparent",
                          color: selected ? "#FFFFFF !important" : `${INK} !important`,
                          backgroundColor: selected
                            ? `${PRIMARY} !important`
                            : "transparent",
                          boxShadow: selected
                            ? "0 4px 14px rgba(101, 0, 20, 0.18)"
                            : "none",
                          transition: "all 0.22s ease",
                          "&:hover": {
                            backgroundColor: selected
                              ? `${PRIMARY} !important`
                              : SOFT_ROSE,
                            borderColor: selected ? PRIMARY : "#F0C5CD",
                          },
                        }}
                      />
                    );
                  })}
                </Tabs>
              </Box>

              {/* Active Tab Panel */}
              <Box role="tabpanel">
                {activeTab === "profile" && (
                  <ProfileTab
                    user={user}
                    loading={profileLoading}
                    error={profileError}
                    onRefresh={loadAccountDetails}
                    onSwitchTab={(tabId) => handleTabChange(null, tabId)}
                  />
                )}

                {activeTab === "addresses" && (
                  <AddressesTab
                    showToast={showToast}
                    onAuthExpired={handleAuthExpired}
                  />
                )}

                {activeTab === "orders" && (
                  <OrdersTab
                    showToast={showToast}
                    onAuthExpired={handleAuthExpired}
                  />
                )}

                {activeTab === "password" && (
                  <ChangePasswordTab
                    showToast={showToast}
                    onPasswordChanged={handlePasswordChanged}
                  />
                )}
              </Box>
            </>
          )}
        </Container>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4500}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            variant="filled"
            sx={{
              width: "100%",
              borderRadius: "12px",
              px: "18px !important",
              py: "10px !important",
              fontFamily: SOURCE_SERIF,
              fontSize: "14px",
              boxShadow: "0 12px 30px rgba(53, 0, 6, 0.22)",
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
}