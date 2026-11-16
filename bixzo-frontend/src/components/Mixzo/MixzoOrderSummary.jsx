"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
  IconButton,
  Divider,
  Alert,
} from "@mui/material";
import {
  ShoppingCartIcon,
  CheckCircleIcon,
  ClockIcon,
  PinDropIcon,
  InfoIcon,
} from "./MixzoIcons";
import { useCart } from "@/context/CartContext";
import { MIXZO_MIN_QUANTITY } from "./mixzoData";

export default function MixzoOrderSummary({
  slots = [],
  maxSlots = 6,
  pricePerBox = 599,
}) {
  const { addToCart } = useCart();
  const [boxQuantity, setBoxQuantity] = useState(MIXZO_MIN_QUANTITY);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const filledItems = slots.filter(Boolean);
  const isComplete = filledItems.length === maxSlots;
  const totalPrice = pricePerBox * boxQuantity;

  const handleIncrement = () => {
    setBoxQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (boxQuantity > MIXZO_MIN_QUANTITY) {
      setBoxQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    if (!isComplete) return;

    const comboKey = filledItems
      .map((i) => i.id)
      .sort()
      .join("-");

    const customMixzoProduct = {
      id: `mixzo-box-${comboKey}`,
      name: `MIXZO Custom Box (${maxSlots} Items)`,
      price: pricePerBox,
      image: filledItems[0]?.image || "/boxhero.jpg",
      category: "MIXZO",
      type: "Custom Box",
      description: `Includes: ${filledItems.map((i) => i.name).join(", ")}`,
      selectedItems: filledItems.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
      })),
    };

    addToCart(customMixzoProduct, boxQuantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 5000);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        borderRadius: "18px",
        p: {
          xs: "20px !important",
          sm: "26px !important",
          md: "28px !important",
        },
        border: "1.5px solid #F0D5D8",
        boxShadow: "0 6px 24px rgba(53, 0, 6, 0.06)",
        position: { md: "sticky" },
        top: { md: "120px" },
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontFamily: "Alga, serif",
          fontSize: { xs: "20px", sm: "22px" },
          fontWeight: 500,
          color: "#350006",
          mb: "6px !important",
        }}
      >
        MIXZO Order Summary
      </Typography>

      <Typography
        sx={{
          fontFamily: "Delight, sans-serif",
          fontSize: "13px",
          color: "#666666",
          mb: { xs: "16px !important", md: "20px !important" },
        }}
      >
        Personalized 6-compartment snack configuration.
      </Typography>

      {/* Selected Items Checklist */}
      <Box
        sx={{
          backgroundColor: "#FAFAF8",
          borderRadius: "12px",
          p: { xs: "12px !important", sm: "16px !important" },
          mb: "18px !important",
          border: "1px solid #EFEAE6",
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: "8px !important" }}
        >
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              color: "#350006",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Included Treats ({filledItems.length}/{maxSlots})
          </Typography>
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "12px",
              color: isComplete ? "#D1960F" : "#7A1626",
              fontWeight: 700,
            }}
          >
            {isComplete ? "Ready" : `${maxSlots - filledItems.length} Missing`}
          </Typography>
        </Stack>

        {filledItems.length === 0 ? (
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "12.5px",
              color: "#999999",
              fontStyle: "italic",
              py: "8px !important",
            }}
          >
            No snacks picked yet. Click &ldquo;+ Add to Box&rdquo; on any item
            below.
          </Typography>
        ) : (
          <Stack spacing={0.8}>
            {filledItems.map((item, idx) => (
              <Stack
                key={idx}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <CheckCircleIcon
                    sx={{ fontSize: "14px", color: "#D1960F" }}
                  />
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "13px",
                      color: "#350006",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: { xs: "170px", sm: "220px" },
                    }}
                  >
                    {item.name}
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    color: "#888888",
                  }}
                >
                  ₹{item.price}
                </Typography>
              </Stack>
            ))}
          </Stack>
        )}
      </Box>

      {/* Pricing Breakdown */}
      <Stack spacing={1.2} sx={{ mb: "18px !important" }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "14px",
              color: "#666666",
            }}
          >
            Price per MIXZO Box:
          </Typography>
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "#350006",
            }}
          >
            ₹{pricePerBox}
          </Typography>
        </Stack>

        {/* Quantity selector (Minimum 10) */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "14px",
                color: "#666666",
              }}
            >
              Box Quantity:
            </Typography>
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "11px",
                color: "#7A1626",
                fontWeight: 600,
              }}
            >
              (Minimum {MIXZO_MIN_QUANTITY} Boxes)
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              border: "1.5px solid #F0D5D8",
              borderRadius: "30px",
              px: "4px !important",
              py: "2px !important",
            }}
          >
            <IconButton
              size="small"
              onClick={handleDecrement}
              disabled={boxQuantity <= MIXZO_MIN_QUANTITY}
              sx={{
                color: "#7A1626",
                width: "28px",
                height: "28px",
                "&:disabled": { color: "#CCCCCC" },
              }}
            >
              -
            </IconButton>
            <Typography
              sx={{
                px: "14px !important",
                fontFamily: "Delight, sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                color: "#350006",
                minWidth: "24px",
                textAlign: "center",
              }}
            >
              {boxQuantity}
            </Typography>
            <IconButton
              size="small"
              onClick={handleIncrement}
              sx={{
                color: "#7A1626",
                width: "28px",
                height: "28px",
              }}
            >
              +
            </IconButton>
          </Box>
        </Stack>

        <Divider sx={{ my: "8px !important" }} />

        {/* Total Price */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: "18px",
              fontWeight: 500,
              color: "#350006",
            }}
          >
            Total Subtotal:
          </Typography>
          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: "22px",
              fontWeight: 600,
              color: "#7A1626",
            }}
          >
            ₹{totalPrice.toLocaleString("en-IN")}
          </Typography>
        </Stack>
      </Stack>

      {/* Add To Cart CTA */}
      <Button
        fullWidth
        variant="contained"
        disabled={!isComplete}
        onClick={handleAddToCart}
        startIcon={<ShoppingCartIcon />}
        sx={{
          backgroundColor: isComplete ? "#7A1626" : "#E0E0E0",
          color: isComplete ? "#FFFFFF" : "#888888",
          fontFamily: "Delight, sans-serif",
          fontSize: "14px",
          fontWeight: 700,
          borderRadius: "12px",
          py: "14px !important",
          textTransform: "none",
          boxShadow: isComplete
            ? "0 8px 24px rgba(122, 22, 38, 0.35)"
            : "none",
          transition: "all 0.25s ease",
          "&:hover": {
            backgroundColor: "#550011",
            transform: isComplete ? "translateY(-2px)" : "none",
          },
        }}
      >
        {isComplete
          ? `Add ${boxQuantity} MIXZO Boxes to Cart`
          : `Pick ${maxSlots - filledItems.length} More Snack${
              maxSlots - filledItems.length > 1 ? "s" : ""
            } to Proceed`}
      </Button>

      {/* Added confirmation */}
      {addedSuccess && (
        <Alert
          severity="success"
          sx={{
            mt: "12px !important",
            fontFamily: "Delight, sans-serif",
            fontSize: "12px",
          }}
        >
          {boxQuantity} MIXZO boxes successfully added to your cart!
        </Alert>
      )}

      {/* Reassurance pills */}
      <Stack
        spacing={1}
        sx={{
          mt: { xs: "18px !important", md: "22px !important" },
          pt: "14px !important",
          borderTop: "1px dashed #F0D5D8",
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <ClockIcon sx={{ fontSize: "15px", color: "#D1960F" }} />
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "11.5px",
              color: "#666666",
            }}
          >
            Requires 10-hour advance ordering schedule
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <PinDropIcon sx={{ fontSize: "15px", color: "#D1960F" }} />
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "11.5px",
              color: "#666666",
            }}
          >
            Delivering across Hyderabad and Bengaluru
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <InfoIcon sx={{ fontSize: "15px", color: "#D1960F" }} />
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "11.5px",
              color: "#666666",
            }}
          >
            All {boxQuantity} boxes contain the same selected 6 items
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
}
