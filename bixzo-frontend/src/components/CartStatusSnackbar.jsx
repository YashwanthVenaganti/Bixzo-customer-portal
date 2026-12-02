"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  IconButton,
  Paper,
  Slide,
  Snackbar,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";

function SlideFromLeftTransition(props) {
  return <Slide {...props} direction="right" />;
}

export default function CartStatusSnackbar({
  popup,
  onClose,
  fallbackRedirect = "/boxes",
}) {
  const router = useRouter();
  const isSuccess = popup?.type === "success";

  const handleLoginRedirect = () => {
    const currentTarget =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : fallbackRedirect;
    router.push(`/login?redirect=${encodeURIComponent(currentTarget || fallbackRedirect)}`);
  };

  return (
    <Snackbar
      open={Boolean(popup?.open)}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      slots={{ transition: SlideFromLeftTransition }}
    >
      <Paper
        elevation={6}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          minHeight: "52px",
          minWidth: { xs: "auto", sm: "288px" },
          maxWidth: { xs: "calc(100vw - 32px)", sm: "420px" },
          px: "20px !important",
          py: "12px !important",
          borderRadius: "14px",
          backgroundColor: "#FFFFFF",
          border: isSuccess ? "1px solid #22C55E" : "1px solid #EF4444",
          boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.14)",
          boxSizing: "border-box",
        }}
      >
        {isSuccess ? (
          <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 22, flexShrink: 0 }} />
        ) : (
          <ErrorOutlineIcon sx={{ color: "#DC2626", fontSize: 22, flexShrink: 0 }} />
        )}

        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "17px",
            fontWeight: 600,
            color: "#1B1B1B",
            lineHeight: 1.25,
            flex: 1,
          }}
        >
          {popup?.message}
        </Typography>

        {!isSuccess && popup?.requiresLogin && (
          <Button
            size="small"
            onClick={handleLoginRedirect}
            sx={{
              color: "#550011",
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: "14px",
              textTransform: "none",
              minWidth: "auto",
              px: "10px !important",
              py: "4px !important",
              borderRadius: "8px",
              backgroundColor: "#FDF6F0",
              flexShrink: 0,
              "&:hover": {
                backgroundColor: "#F3E5DA",
              },
            }}
          >
            Login
          </Button>
        )}

        {!isSuccess && onClose && (
          <IconButton
            size="small"
            aria-label="Close"
            onClick={(event) => onClose(event, "closeButton")}
            sx={{
              color: "#666666",
              p: "4px !important",
              flexShrink: 0,
              "&:hover": {
                color: "#1B1B1B",
                backgroundColor: "rgba(0, 0, 0, 0.05)",
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
      </Paper>
    </Snackbar>
  );
}
