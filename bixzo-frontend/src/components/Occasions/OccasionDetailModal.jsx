"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  IconButton,
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  Stack,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import StarIcon from "@mui/icons-material/Star";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import VerifiedIcon from "@mui/icons-material/Verified";

/* -------------------------------------------------------
   Every padding and margin value below carries !important.
   Spacing numbers were converted to px (1 unit = 8px), so the
   look is identical to before:
     0.3 = 2.4px   0.6 = 4.8px   0.8 = 6.4px   1 = 8px
     1.2 = 9.6px   1.5 = 12px    2 = 16px      2.5 = 20px
     3 = 24px      3.5 = 28px
------------------------------------------------------- */

function OccasionDetailContent({ box, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAdd = () => {
    if (onAddToCart) {
      onAddToCart(box, quantity);
    }
    if (onClose) {
      onClose();
    }
  };

  const discount =
    box.originalPrice && box.originalPrice > box.price
      ? box.originalPrice - box.price
      : 0;

  return (
    <>
      {/* Close button */}
      <IconButton
        onClick={onClose}
        aria-label="close"
        sx={{
          position: "absolute",
          right: 12,
          top: 12,
          zIndex: 10,
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          color: "#350006",
          "&:hover": {
            backgroundColor: "#FFFFFF",
          },
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>

      <DialogContent sx={{ p: "0px !important" }}>
        <Grid container>
          {/* Left Column: Image */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: { xs: 240, md: "100%" },
                minHeight: { md: 440 },
                backgroundColor: "#F5ECEE",
              }}
            >
              <Image
                src={box.image}
                alt={box.title}
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
              />

              {box.itemsCount && (
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    backgroundColor: "rgba(53, 0, 6, 0.88)",
                    backdropFilter: "blur(6px)",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 600,
                    px: "12px !important",
                    py: "4.8px !important",
                    borderRadius: "6px",
                  }}
                >
                  {box.itemsCount}
                </Box>
              )}
            </Box>
          </Grid>

          {/* Right Column: Details */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              p: { xs: "20px !important", sm: "28px !important" },
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Category & Rating */}
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ mb: "8px !important" }}
            >
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#7A1626",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {box.category}
              </Typography>

              {box.rating && (
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <StarIcon sx={{ fontSize: 16, color: "#D1960F" }} />
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#350006",
                    }}
                  >
                    {box.rating}
                  </Typography>
                  {box.reviewsCount && (
                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: "12px",
                        color: "#777",
                      }}
                    >
                      ({box.reviewsCount} reviews)
                    </Typography>
                  )}
                </Stack>
              )}
            </Stack>

            {/* Title */}
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "24px", sm: "28px" },
                fontWeight: 400,
                color: "#350006",
                lineHeight: 1.25,
                mb: "12px !important",
              }}
            >
              {box.title}
            </Typography>

            {/* Price section */}
            <Stack
              direction="row"
              alignItems="baseline"
              spacing={1.5}
              sx={{ mb: "16px !important" }}
            >
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "26px",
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
                    fontSize: "16px",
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
                    fontSize: "11px",
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 700,
                  }}
                />
              )}
              {box.minimum && (
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    color: "#7A1626",
                    fontWeight: 600,
                    ml: "auto !important",
                  }}
                >
                  Min. Order: {box.minimum}
                </Typography>
              )}
            </Stack>

            {/* Description */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "13.5px",
                color: "#555",
                lineHeight: 1.6,
                mb: "20px !important",
              }}
            >
              {box.description}
            </Typography>

            <Divider sx={{ my: "12px !important", borderColor: "#F5ECEE" }} />

            {/* Included Items / Detailed Breakdown */}
            <Box sx={{ mb: "20px !important" }}>
              <Stack
                direction="row"
                spacing={0.8}
                alignItems="center"
                sx={{ mb: "12px !important" }}
              >
                <RestaurantMenuIcon
                  sx={{ fontSize: 17, color: "#7A1626" }}
                />
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#350006",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  What&apos;s Inside This Box
                </Typography>
              </Stack>

              {box.snacksDetailed && box.snacksDetailed.length > 0 ? (
                <Stack spacing={1}>
                  {box.snacksDetailed.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        p: "9.6px !important",
                        borderRadius: "8px",
                        backgroundColor: "#FAFAF8",
                        border: "1px solid #F5ECEE",
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="baseline"
                      >
                        <Typography
                          sx={{
                            fontFamily: "Delight, sans-serif",
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "#350006",
                          }}
                        >
                          {item.name}
                        </Typography>
                        {item.portion && (
                          <Typography
                            sx={{
                              fontFamily: "Delight, sans-serif",
                              fontSize: "11px",
                              color: "#D1960F",
                              fontWeight: 700,
                            }}
                          >
                            {item.portion}
                          </Typography>
                        )}
                      </Stack>
                      {item.desc && (
                        <Typography
                          sx={{
                            fontFamily: "Delight, sans-serif",
                            fontSize: "12px",
                            color: "#666",
                            mt: "2.4px !important",
                          }}
                        >
                          {item.desc}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Stack>
              ) : box.snacks && box.snacks.length > 0 ? (
                <Stack spacing={0.8}>
                  {box.snacks.map((item, idx) => (
                    <Stack
                      key={idx}
                      direction="row"
                      spacing={1}
                      alignItems="center"
                    >
                      <VerifiedIcon
                        sx={{ fontSize: 14, color: "#7A1626" }}
                      />
                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: "13px",
                          color: "#444",
                        }}
                      >
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              ) : null}
            </Box>

            {/* Nutrition / Highlights note */}
            {box.nutrition && (
              <Box
                sx={{
                  backgroundColor: "#FFF9E6",
                  border: "1px solid #FFE082",
                  borderRadius: "8px",
                  p: "9.6px !important",
                  mb: "24px !important",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    color: "#7D5200",
                    lineHeight: 1.5,
                  }}
                >
                  <strong>Note:</strong> {box.nutrition}
                </Typography>
              </Box>
            )}

            {/* Bottom Actions: Stepper + Add to Cart */}
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              sx={{
                mt: "auto !important",
                pt: "16px !important",
                borderTop: "1px solid #F5ECEE",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                sx={{
                  backgroundColor: "#F5ECEE",
                  borderRadius: "8px",
                  border: "1px solid #E8D8DB",
                  px: "6.4px !important",
                  py: "2.4px !important",
                }}
              >
                <IconButton
                  size="small"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  sx={{ color: "#350006" }}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "14px",
                    fontWeight: 700,
                    minWidth: "28px",
                    textAlign: "center",
                    color: "#350006",
                  }}
                >
                  {quantity}
                </Typography>
                <IconButton
                  size="small"
                  onClick={handleIncrement}
                  sx={{ color: "#350006" }}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Stack>

              <Button
                variant="contained"
                fullWidth
                onClick={handleAdd}
                startIcon={<ShoppingBagOutlinedIcon />}
                sx={{
                  backgroundColor: "#550011",
                  color: "#FFFFFF",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  py: "9.6px !important",
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#350006",
                  },
                }}
              >
                Add {quantity} {quantity > 1 ? "Boxes" : "Box"} to Cart (₹
                {box.price * quantity})
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </DialogContent>
    </>
  );
}

export default function OccasionDetailModal({
  open,
  box,
  onClose,
  onAddToCart,
}) {
  if (!box) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: { xs: "16px", sm: "20px" },
          overflow: "hidden",
          border: "1px solid #F0D5D8",
          boxShadow: "0 25px 60px rgba(53, 0, 6, 0.25)",
        },
      }}
    >
      <OccasionDetailContent
        key={box.id}
        box={box}
        onClose={onClose}
        onAddToCart={onAddToCart}
      />
    </Dialog>
  );
}