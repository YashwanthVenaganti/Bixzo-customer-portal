"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { PRIMARY, BG } from "./checkoutStyles";
import { StepButtons } from "./CheckoutShared";

export default function OrderSummaryStep({
  items = [],
  subtotal = 0,
  shipping = 0,
  discount = 0,
  total = 0,
  onNext,
  onBack,
}) {
  return (
    <Box
      sx={{
        px: { xs: "12px !important", md: "15px !important" },
        py: "15px !important",
        backgroundColor: BG,
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 2fr) minmax(230px, 0.9fr)",
          },
          gap: "15px",
          alignItems: "start",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            gap: "10px",
          }}
        >
          {items.map((item, index) => (
            <Box
              key={item.id}
              sx={{
                minHeight: { xs: "66px", md: "75px" },
                display: "flex",
                alignItems: "center",
                gap: { xs: "10px", md: "12px" },
                p: "10px !important",
                border: "1px solid #E8E1E1",
                borderRadius: "9px",
                boxSizing: "border-box",
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.name}
                sx={{
                  width: { xs: "44px", md: "52px" },
                  height: { xs: "44px", md: "52px" },
                  borderRadius: "50%",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif !important",
                    fontSize: { xs: "14px", sm: "15px", md: "16px" },
                    fontWeight: 500,
                    fontStyle: "normal",
                    lineHeight: 1.2,
                    letterSpacing: "0%",
                    color: "#000000 !important",
                    WebkitTextFillColor: "#000000",
                    opacity: "1 !important",
                    visibility: "visible !important",
                    m: "0px !important",
                  }}
                >
                  Item {String(index + 1).padStart(2, "0")}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif !important",
                    fontSize: { xs: "12px", sm: "13px", md: "14px" },
                    fontWeight: 400,
                    fontStyle: "normal",
                    lineHeight: 1.35,
                    letterSpacing: "0%",
                    color: "#7A7474 !important",
                    WebkitTextFillColor: "#7A7474",
                    opacity: "1 !important",
                    visibility: "visible !important",
                    mt: "4px !important",
                    mb: "0px !important",
                  }}
                >
                  A delicious bite
                  <br />
                  packed with flavour
                </Typography>
              </Box>

              <Box
                sx={{
                  textAlign: "right",
                  flexShrink: 0,
                  ml: "auto !important",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif !important",
                    fontSize: { xs: "15px", sm: "17px", md: "20px" },
                    fontWeight: 400,
                    fontStyle: "normal",
                    lineHeight: 1.2,
                    letterSpacing: "0%",
                    textAlign: "right",
                    color: "#000000 !important",
                    WebkitTextFillColor: "#000000",
                    opacity: "1 !important",
                    visibility: "visible !important",
                    m: "0px !important",
                  }}
                >
                  ₹{Number(item.price || 0).toLocaleString("en-IN")}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "12px", sm: "14px", md: "16px" },
                    fontWeight: 200,
                    fontStyle: "normal",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    textAlign: "right",
                    color: "#565656",
                    mt: "4px !important",
                    mb: "0px !important",
                  }}
                >
                  Qty: {item.quantity || 1}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            borderRadius: "7px",
            overflow: "hidden",
            border: "1px solid #F0EAEA",
          }}
        >
          <Box
            sx={{
              backgroundColor: PRIMARY,
              color: "#FFFFFF",
              px: { xs: "14px !important", md: "16px !important" },
              py: { xs: "12px !important", md: "14px !important" },
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                fontWeight: 400,
                fontStyle: "normal",
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                m: "0px !important",
              }}
            >
              Order Summary
            </Typography>
          </Box>

          {[
            ["Subtotal", subtotal],
            ["Shipping", shipping],
            ["Coupon Discount", -discount],
            ["Total", total],
          ].map(([label, amount]) => (
            <Box
              key={label}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                px: { xs: "14px !important", md: "17px !important" },
                py: { xs: "11px !important", md: "13px !important" },
                borderBottom: "1px solid #EEEAEA",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  fontStyle: "normal",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#838383",
                  m: "0px !important",
                }}
              >
                {label}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif",
                  fontSize: "20px",
                  fontWeight: 400,
                  fontStyle: "normal",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: label === "Coupon Discount" ? "#90EE90" : "#171313",
                  m: "0px !important",
                }}
              >
                {label === "Coupon Discount" ? "-₹" : "₹"}
                {Math.abs(amount).toLocaleString("en-IN")}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <StepButtons
        onNext={onNext}
        onBack={onBack}
        nextLabel={`Pay ₹${(total || 0).toLocaleString("en-IN")}`}
      />
    </Box>
  );
}