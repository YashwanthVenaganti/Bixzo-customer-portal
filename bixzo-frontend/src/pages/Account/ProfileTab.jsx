"use client";

import React from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import {
  ArrowForwardOutlined,
  LockOutlined,
  LocationOnOutlined,
  ReceiptLongOutlined,
  RefreshOutlined,
  VerifiedUserOutlined,
} from "@mui/icons-material";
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
  formatDateTime,
  secondaryButtonStyles,
} from "./accountStyles";

function getInitials(user) {
  const first = String(user?.first_name || "").trim();
  const last = String(user?.last_name || "").trim();
  if (first || last) {
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase() || "B";
  }
  const email = String(user?.email || "").trim();
  return email ? email.charAt(0).toUpperCase() : "B";
}

function getFullName(user) {
  const combined = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();
  return combined || user?.full_name || user?.name || "BIXZO Member";
}

function formatRoleLabel(role) {
  if (!role) return "";
  if (typeof role === "string") return role;
  return role.name || role.code || role.role || "";
}

export default function ProfileTab({
  user,
  loading,
  error,
  onRefresh,
  onSwitchTab,
}) {
  if (loading && !user) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          py: "80px !important",
        }}
      >
        <CircularProgress sx={{ color: PRIMARY }} />
      </Box>
    );
  }

  if (error && !user) {
    return (
      <Alert
        severity="error"
        action={
          <Button
            color="inherit"
            size="small"
            onClick={onRefresh}
            sx={{ fontFamily: "'Cormorant Garamond', serif !important", fontWeight: 600, fontSize: "15px" }}
          >
            Retry
          </Button>
        }
        sx={{
          borderRadius: "14px",
          p: "16px 20px !important",
          fontFamily: "'Source Serif 4', serif",
        }}
      >
        {error}
      </Alert>
    );
  }

  const fullName = getFullName(user);
  const roles = Array.isArray(user?.roles)
    ? user.roles.map(formatRoleLabel).filter(Boolean)
    : [];

  const detailFields = [
    { label: "First Name", value: user?.first_name || "—" },
    { label: "Last Name", value: user?.last_name || "—" },
    { label: "Email Address", value: user?.email || "—" },
    { label: "Phone Number", value: user?.phone || "Not provided" },
    {
      label: "Account Type",
      value: user?.account_type
        ? String(user.account_type).replaceAll("_", " ")
        : "CUSTOMER",
    },
    {
      label: "Last Login",
      value: formatDateTime(user?.last_login_at),
    },
  ];

  const quickActions = [
    {
      tab: "addresses",
      title: "Saved Addresses",
      description:
        "Add, edit, delete, or choose your default delivery address.",
      icon: <LocationOnOutlined sx={{ color: PRIMARY, fontSize: 24 }} />,
    },
    {
      tab: "orders",
      title: "Most Recent Order",
      description:
        "Check live order status, inspect items, or cancel eligible orders.",
      icon: <ReceiptLongOutlined sx={{ color: PRIMARY, fontSize: 24 }} />,
    },
    {
      tab: "password",
      title: "Security & Password",
      description:
        "Update your password to keep your BIXZO account secure.",
      icon: <LockOutlined sx={{ color: PRIMARY, fontSize: 24 }} />,
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: { xs: "20px", sm: "24px", md: "28px" },
      }}
    >
      {/* Member Identity Card */}
      <Box
        sx={{
          width: "100%",
          boxSizing: "border-box",
          borderRadius: "18px",
          backgroundColor: SOFT_ROSE,
          border: "1.5px solid #EFC2CA",
          boxShadow: "0px 10px 28px rgba(101, 0, 20, 0.06)",
          p: {
            xs: "20px 16px !important",
            sm: "26px 28px !important",
            md: "34px 38px !important",
          },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          gap: { xs: "18px", md: "24px" },
        }}
      >
        {/* Single Responsive Avatar + Details Wrapper */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            gap: { xs: "14px", sm: "18px", md: "24px" },
            width: "100%",
            minWidth: 0,
          }}
        >
          <Avatar
            sx={{
              width: { xs: 56, sm: 64, md: 76 },
              height: { xs: 56, sm: 64, md: 76 },
              backgroundColor: DARK_MAROON,
              border: `2px solid ${GOLD_ACCENT}`,
              color: "#FFFFFF",
              fontFamily: CORMORANT,
              fontSize: { xs: "22px", sm: "26px", md: "30px" },
              fontWeight: 600,
              flexShrink: 0,
              boxShadow: "0 8px 20px rgba(79, 21, 36, 0.22)",
            }}
          >
            {getInitials(user)}
          </Avatar>

          <Box
            sx={{
              width: "100%",
              minWidth: 0,
              overflow: "hidden",
            }}
          >
            <Typography
              sx={{
                fontFamily: CORMORANT,
                fontSize: { xs: "22px", sm: "28px", md: "34px" },
                fontWeight: 500,
                lineHeight: 1.15,
                color: DARK_MAROON,
                textTransform: "uppercase",
                overflowWrap: "anywhere",
                wordBreak: "break-word",
              }}
            >
              {fullName}
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                flexWrap: "wrap",
                alignItems: { xs: "flex-start", sm: "center" },
                gap: { xs: "4px", sm: "8px" },
                mt: "6px !important",
                width: "100%",
                minWidth: 0,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif",
                  fontSize: { xs: "13.5px", sm: "15px", md: "15.5px" },
                  fontWeight: 400,
                  color: "#5C2A35",
                  lineHeight: 1.4,
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                }}
              >
                {user?.email || "No email on file"}
              </Typography>

              {user?.phone && (
                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', serif",
                    fontSize: { xs: "13px", sm: "15px", md: "15.5px" },
                    fontWeight: 400,
                    color: "#5C2A35",
                    lineHeight: 1.4,
                    "&::before": {
                      content: { xs: '""', sm: '"• "' },
                    },
                  }}
                >
                  {user.phone}
                </Typography>
              )}
            </Box>

            <Stack
              direction="row"
              useFlexGap
              flexWrap="wrap"
              sx={{
                gap: { xs: "8px !important", sm: "10px !important" },
                mt: { xs: "12px !important", sm: "16px !important" },
                width: "100%",
              }}
            >
              <Chip
                icon={
                  <VerifiedUserOutlined
                    sx={{
                      fontSize: { xs: "14px !important", sm: "16px !important" },
                      color: "#166534 !important",
                    }}
                  />
                }
                label={user?.status ? String(user.status).toUpperCase() : "ACTIVE"}
                sx={{
                  height: { xs: "28px", sm: "32px" },
                  maxWidth: "100%",
                  px: "4px !important",
                  borderRadius: "999px",
                  backgroundColor: "#E7F6EC",
                  color: "#166534",
                  border: "1px solid #B4E2C3",
                  fontFamily: "'Source Serif 4', serif",
                  fontSize: { xs: "11px", sm: "12px" },
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  "& .MuiChip-icon": {
                    ml: "6px !important",
                    mr: "0px !important",
                  },
                  "& .MuiChip-label": {
                    pl: "6px !important",
                    pr: "10px !important",
                    py: "0px !important",
                  },
                }}
              />

              {user?.account_type && (
                <Chip
                  label={String(user.account_type).toUpperCase()}
                  sx={{
                    height: { xs: "28px", sm: "32px" },
                    maxWidth: "100%",
                    px: "2px !important",
                    borderRadius: "999px",
                    backgroundColor: "#FFFFFF",
                    color: DARK_MAROON,
                    border: "1px solid #E8C7CD",
                    fontFamily: "'Source Serif 4', serif",
                    fontSize: { xs: "11px", sm: "12px" },
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    "& .MuiChip-label": {
                      px: { xs: "12px !important", sm: "14px !important" },
                      py: "0px !important",
                    },
                  }}
                />
              )}

              {roles.map((role) => (
                <Chip
                  key={role}
                  label={role}
                  sx={{
                    height: { xs: "28px", sm: "32px" },
                    maxWidth: "100%",
                    px: "2px !important",
                    borderRadius: "999px",
                    backgroundColor: DARK_MAROON,
                    color: "#FFFFFF",
                    fontFamily: "'Source Serif 4', serif",
                    fontSize: { xs: "11px", sm: "12px" },
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    "& .MuiChip-label": {
                      px: { xs: "12px !important", sm: "14px !important" },
                      py: "0px !important",
                    },
                  }}
                />
              ))}
            </Stack>
          </Box>
        </Box>

        <Button
          onClick={onRefresh}
          disabled={loading}
          startIcon={
            loading ? (
              <CircularProgress size={16} sx={{ color: PRIMARY }} />
            ) : (
              <RefreshOutlined />
            )
          }
          sx={{
            ...secondaryButtonStyles,
            backgroundColor: "#FFFFFF",
            flexShrink: 0,
            width: { xs: "100%", sm: "auto" },
            alignSelf: { xs: "stretch", sm: "flex-start", md: "center" },
          }}
        >
          Refresh Profile
        </Button>
      </Box>

      {/* Personal Information Grid Card */}
      <Box
        sx={{
          ...cardStyles,
          width: "100%",
          boxSizing: "border-box",
          p: {
            xs: "20px 16px !important",
            sm: "28px 28px !important",
            md: "36px 40px !important",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: "8px",
            mb: { xs: "16px !important", md: "20px !important" },
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif !important",
                fontSize: { xs: "22px", sm: "25px", md: "28px" },
                fontWeight: 500,
                color: INK,
                textTransform: "uppercase",
                lineHeight: 1.1,
              }}
            >
              Personal Information
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif",
                fontSize: { xs: "13.5px", sm: "14.5px" },
                color: MUTED,
                mt: "6px !important",
              }}
            >
              Your verified BIXZO member identity and session activity.
            </Typography>
          </Box>
        </Box>

        <Divider
          sx={{
            borderColor: BORDER_COLOR,
            mb: { xs: "18px !important", md: "26px !important" },
          }}
        />

        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: { xs: "14px", sm: "18px", md: "24px" },
          }}
        >
          {detailFields.map((field) => (
            <Box
              key={field.label}
              sx={{
                backgroundColor: BG,
                border: `1.5px solid ${BORDER_COLOR}`,
                borderRadius: "12px",
                p: { xs: "16px 16px !important", md: "18px 20px !important" },
                minWidth: 0,
                boxSizing: "border-box",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
                "&:hover": {
                  borderColor: "#D8B9BE",
                  backgroundColor: "#FFFBF7",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond', serif !important",
                  fontSize: { xs: "13.5px", md: "14.5px" },
                  fontWeight: 600,
                  color: MUTED,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {field.label}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif",
                  fontSize: { xs: "15px", md: "16.5px" },
                  fontWeight: 500,
                  color: INK,
                  mt: "8px !important",
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                }}
              >
                {field.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Quick Action Cards */}
      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gap: { xs: "14px", sm: "18px", md: "24px" },
        }}
      >
        {quickActions.map((item) => (
          <Box
            key={item.tab}
            onClick={() => onSwitchTab(item.tab)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSwitchTab(item.tab);
              }
            }}
            sx={{
              ...cardStyles,
              backgroundColor: SOFT_CREAM,
              borderColor: "#E5D3C4",
              p: { xs: "20px 18px !important", md: "24px 26px !important" },
              minWidth: 0,
              boxSizing: "border-box",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px",
              transition:
                "transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
              "&:hover": {
                borderColor: PRIMARY,
                transform: "translateY(-3px)",
                boxShadow: "0 14px 28px rgba(101, 0, 20, 0.11)",
              },
              "&:hover .quick-arrow": {
                transform: "translateX(4px)",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  minWidth: 0,
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: "12px",
                    backgroundColor: "#FFFFFF",
                    border: "1.5px solid #EBD9CE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </Box>
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontSize: { xs: "20px", md: "22px" },
                    fontWeight: 600,
                    color: DARK_MAROON,
                    lineHeight: 1.15,
                  }}
                >
                  {item.title}
                </Typography>
              </Box>

              <ArrowForwardOutlined
                className="quick-arrow"
                sx={{
                  fontSize: 18,
                  color: PRIMARY,
                  flexShrink: 0,
                  transition: "transform 0.22s ease",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif",
                fontSize: { xs: "14px", md: "14.5px" },
                color: "#4F3F41",
                lineHeight: 1.55,
              }}
            >
              {item.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}