"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Chip,
  Stack,
  Tooltip,
  SvgIcon,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import StarIcon from "@mui/icons-material/Star";

function CheckCircleOutlineIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path d="M16.59 7.58L10 14.17l-3.59-3.58L5 12l5 5 8-8zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
    </SvgIcon>
  );
}

export default function OccasionProductCard({
  box,
  onAddToCart,
  onOpenDetails,
}) {
  const [quantity, setQuantity] = useState(1);

  if (!box) return null;

  const handleIncrement = (e) => {
    e.stopPropagation();
    setQuantity((q) => q + 1);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    setQuantity((q) => (q > 1 ? q - 1 : 1));
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(box, quantity);
    }
  };

  const handleDetails = (e) => {
    e.stopPropagation();
    if (onOpenDetails) {
      onOpenDetails(box);
    }
  };

  const discount =
    box.originalPrice && box.originalPrice > box.price
      ? box.originalPrice - box.price
      : 0;

  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid #F0D5D8",
        boxShadow: "0 4px 16px rgba(53, 0, 6, 0.05)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "all 0.3s cubic-bezier(0.2, 0, 0, 1)",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 14px 30px rgba(53, 0, 6, 0.12)",
          borderColor: "#E2ADB4",
        },
      }}
    >
      {/* Product Image Section */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 200, sm: 220 },
          backgroundColor: "#F5ECEE",
          overflow: "hidden",
          cursor: "pointer",
        }}
        onClick={handleDetails}
      >
        <Image
          src={box.image}
          alt={box.title}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
          style={{
            objectFit: "cover",
            transition: "transform 0.4s ease",
          }}
        />

        {/* Top-Left Badge: Items count */}
        {box.itemsCount && (
          <Box
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              backgroundColor: "rgba(53, 0, 6, 0.88)",
              backdropFilter: "blur(6px)",
              color: "#FFFFFF",
              fontSize: "11px",
              fontFamily: "Delight, sans-serif",
              fontWeight: 600,
              px: 1.2,
              py: 0.5,
              borderRadius: "6px",
              letterSpacing: "0.02em",
            }}
          >
            {box.itemsCount}
          </Box>
        )}

        {/* Top-Right: Rating Badge */}
        {box.rating && (
          <Box
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(4px)",
              color: "#350006",
              fontSize: "11px",
              fontFamily: "Delight, sans-serif",
              fontWeight: 700,
              px: 1,
              py: 0.4,
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              gap: 0.4,
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            }}
          >
            <StarIcon sx={{ fontSize: 13, color: "#D1960F" }} />
            {box.rating}
            {box.reviewsCount && (
              <span style={{ color: "#777", fontWeight: 400 }}>
                ({box.reviewsCount})
              </span>
            )}
          </Box>
        )}

        {/* Min order tag if available */}
        {box.minimum && (
          <Box
            sx={{
              position: "absolute",
              bottom: 10,
              left: 12,
              backgroundColor: "rgba(209, 150, 15, 0.92)",
              color: "#350006",
              fontSize: "10px",
              fontFamily: "Delight, sans-serif",
              fontWeight: 700,
              px: 1,
              py: 0.3,
              borderRadius: "4px",
              textTransform: "uppercase",
            }}
          >
            Min. {box.minimum}
          </Box>
        )}
      </Box>

      {/* Card Content */}
      <Box
        sx={{
          p: { xs: "18px !important", sm: "22px !important", md: "24px !important" },
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        {/* Category */}
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: "11px",
            fontWeight: 700,
            color: "#7A1626",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            mb: "6px !important",
          }}
        >
          {box.category}
        </Typography>

        {/* Title */}
        <Typography
          variant="h3"
          onClick={handleDetails}
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "20px", sm: "22px" },
            fontWeight: 400,
            color: "#350006",
            lineHeight: 1.3,
            mb: "8px !important",
            cursor: "pointer",
            "&:hover": {
              color: "#7A1626",
            },
          }}
        >
          {box.title}
        </Typography>

        {/* Description snippet */}
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: "13px",
            color: "#666",
            lineHeight: 1.55,
            mb: "16px !important",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {box.description}
        </Typography>

        {/* Snacks preview list */}
        {box.snacks && box.snacks.length > 0 && (
          <Box
            sx={{
              backgroundColor: "#FAFAF8",
              borderRadius: "8px",
              p: "14px !important",
              mb: "18px !important",
              border: "1px solid #F5ECEE",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "11px",
                fontWeight: 700,
                color: "#550011",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                mb: "8px !important",
              }}
            >
              Included In Box:
            </Typography>
            <Stack spacing={0.7}>
              {box.snacks.slice(0, 3).map((item, i) => (
                <Stack
                  key={i}
                  direction="row"
                  spacing={0.8}
                  alignItems="center"
                >
                  <CheckCircleOutlineIcon
                    sx={{ fontSize: 13, color: "#D1960F", flexShrink: 0 }}
                  />
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "12px",
                      color: "#444",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item}
                  </Typography>
                </Stack>
              ))}
              {box.snacks.length > 3 && (
                <Typography
                  onClick={handleDetails}
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "11px",
                    color: "#7A1626",
                    fontWeight: 600,
                    cursor: "pointer",
                    mt: "4px !important",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  +{box.snacks.length - 3} more items & details →
                </Typography>
              )}
            </Stack>
          </Box>
        )}

        {/* Price & Quantity & Actions at Bottom */}
        <Box
          sx={{
            mt: "auto !important",
            pt: "16px !important",
            borderTop: "1px solid #F5ECEE",
          }}
        >
          {/* Price display */}
          <Stack
            direction="row"
            alignItems="baseline"
            spacing={1}
            sx={{ mb: "14px !important" }}
          >
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#350006",
              }}
            >
              ₹{box.price}
            </Typography>

            {box.originalPrice && box.originalPrice > box.price && (
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "14px",
                  color: "#999",
                  textDecoration: "line-through",
                }}
              >
                ₹{box.originalPrice}
              </Typography>
            )}

            {discount > 0 && (
              <Chip
                label={`Save ₹${discount}`}
                size="small"
                sx={{
                  backgroundColor: "#E8F5E9",
                  color: "#2E7D32",
                  fontSize: "10px",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  height: "20px",
                }}
              />
            )}
          </Stack>

          {/* Stepper + Add to Cart */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ gap: "8px !important" }}
          >
            {/* Stepper */}
            <Stack
              direction="row"
              alignItems="center"
              sx={{
                backgroundColor: "#F5ECEE",
                borderRadius: "8px",
                border: "1px solid #E8D8DB",
                px: "6px !important",
                py: "2px !important",
              }}
            >
              <IconButton
                size="small"
                onClick={handleDecrement}
                disabled={quantity <= 1}
                sx={{ p: "4px !important", color: "#350006" }}
              >
                <RemoveIcon sx={{ fontSize: 14 }} />
              </IconButton>
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "13px",
                  fontWeight: 700,
                  minWidth: "24px",
                  textAlign: "center",
                  color: "#350006",
                }}
              >
                {quantity}
              </Typography>
              <IconButton
                size="small"
                onClick={handleIncrement}
                sx={{ p: "4px !important", color: "#350006" }}
              >
                <AddIcon sx={{ fontSize: 14 }} />
              </IconButton>
            </Stack>

            {/* Add to Cart button */}
            <Button
              variant="contained"
              fullWidth
              onClick={handleAdd}
              startIcon={<ShoppingBagOutlinedIcon fontSize="small" />}
              sx={{
                backgroundColor: "#550011",
                color: "#FFFFFF",
                fontFamily: "Delight, sans-serif",
                fontWeight: 700,
                fontSize: { xs: "12px", sm: "13px" },
                py: "10px !important",
                px: "14px !important",
                borderRadius: "8px",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#350006",
                },
              }}
            >
              Add to Cart
            </Button>

            {/* Info button */}
            <Tooltip title="View full box breakdown">
              <IconButton
                size="small"
                onClick={handleDetails}
                sx={{
                  color: "#7A1626",
                  border: "1px solid #F0D5D8",
                  borderRadius: "8px",
                  p: "9px !important",
                  "&:hover": {
                    backgroundColor: "#F5ECEE",
                  },
                }}
              >
                <InfoOutlinedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
