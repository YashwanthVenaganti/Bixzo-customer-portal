"use client";

import React from "react";
import { useRouter } from "next/router";
import { Alert, Button, Paper, Snackbar, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function CartStatusSnackbar({
  popup,
  onClose,
  fallbackRedirect = "/boxes",
}) {
  const router = useRouter();

  return (
    <Snackbar
      open={Boolean(popup?.open)}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      {popup?.type === "success" ? (
        <Paper
          elevation={6}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            px: "20px !important",
            py: "12px !important",
            borderRadius: "14px",
            backgroundColor: "#FFFFFF",
            border: "1px solid #22C55E",
            boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.14)",
          }}
        >
          <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 22 }} />
          <Typography
            sx={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "17px",
              fontWeight: 600,
              color: "#1B1B1B",
              lineHeight: 1.2,
            }}
          >
            {popup.message}
          </Typography>
        </Paper>
      ) : (
        <Alert
          severity="error"
          onClose={onClose}
          action={
            popup?.requiresLogin ? (
              <Button
                color="inherit"
                size="small"
                onClick={() =>
                  router.push(
                    `/login?redirect=${encodeURIComponent(
                      router.asPath || fallbackRedirect
                    )}`
                  )
                }
              >
                Login
              </Button>
            ) : null
          }
          sx={{
            borderRadius: "12px",
            boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.14)",
          }}
        >
          {popup?.message}
        </Alert>
      )}
    </Snackbar>
  );
}
