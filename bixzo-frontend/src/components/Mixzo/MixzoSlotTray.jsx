"use client";

import React from "react";
import Image from "next/image";
import {
  Box,
  Typography,
  Grid,
  Stack,
  IconButton,
  Button,
  Chip,
} from "@mui/material";
import { CloseIcon, RefreshIcon, BentoBoxIcon, CheckCircleIcon } from "./MixzoIcons";

export default function MixzoSlotTray({
  slots = [],
  maxSlots = 6,
  onRemoveSlot,
  onClearSlots,
}) {
  const filledCount = slots.filter(Boolean).length;
  const isComplete = filledCount === maxSlots;

  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        borderRadius: "18px",
        p: {
          xs: "18px !important",
          sm: "24px !important",
          md: "28px !important",
        },
        border: "1.5px solid",
        borderColor: isComplete ? "#D1960F" : "#F0D5D8",
        boxShadow: isComplete
          ? "0 10px 30px rgba(209, 150, 15, 0.18)"
          : "0 4px 18px rgba(53, 0, 6, 0.05)",
        mb: { xs: "24px !important", md: "32px !important" },
      }}
    >
      {/* Tray Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={1.5}
        sx={{ mb: { xs: "18px !important", md: "22px !important" } }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: isComplete ? "#D1960F" : "#7A1626",
              color: isComplete ? "#350006" : "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <BentoBoxIcon sx={{ fontSize: "22px" }} />
          </Box>
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "18px", sm: "20px" },
                fontWeight: 500,
                color: "#350006",
                lineHeight: 1.2,
              }}
            >
              Your 6-Item MIXZO Box
            </Typography>
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                color: "#666666",
              }}
            >
              {isComplete
                ? "All 6 slots filled! You can now adjust quantity and add to cart."
                : `Select ${maxSlots - filledCount} more snack${
                    maxSlots - filledCount > 1 ? "s" : ""
                  } to complete this box.`}
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <Chip
            icon={
              isComplete ? (
                <CheckCircleIcon
                  sx={{ fontSize: "14px", color: "#350006 !important" }}
                />
              ) : undefined
            }
            label={`${filledCount} / ${maxSlots} Items`}
            size="small"
            sx={{
              backgroundColor: isComplete
                ? "#D1960F"
                : "rgba(122, 22, 38, 0.08)",
              color: isComplete ? "#350006" : "#7A1626",
              fontFamily: "Delight, sans-serif",
              fontWeight: 700,
              fontSize: "12px",
            }}
          />
          {filledCount > 0 && (
            <Button
              size="small"
              onClick={onClearSlots}
              startIcon={<RefreshIcon sx={{ fontSize: "14px" }} />}
              sx={{
                color: "#888888",
                fontFamily: "Delight, sans-serif",
                fontSize: "11px",
                textTransform: "none",
                minWidth: "auto",
                "&:hover": { color: "#7A1626" },
              }}
            >
              Clear
            </Button>
          )}
        </Stack>
      </Stack>

      {/* Visual 6 Slots Grid: Uses Grid container and size={{ xs: 12, md: 6 }} or responsive slots */}
      <Grid container spacing={{ xs: 1.5, sm: 2 }}>
        {Array.from({ length: maxSlots }).map((_, idx) => {
          const item = slots[idx];

          if (item) {
            return (
              <Grid size={{ xs: 6, sm: 4, md: 4 }} key={`slot-${idx}-${item.id}`}>
                <Box
                  sx={{
                    position: "relative",
                    backgroundColor: "#FAFAF8",
                    borderRadius: "14px",
                    p: { xs: "10px !important", sm: "12px !important" },
                    border: "1.5px solid #7A1626",
                    boxShadow: "0 2px 8px rgba(53, 0, 6, 0.06)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    minHeight: { xs: "140px", sm: "155px" },
                    transition: "all 0.2s ease",
                  }}
                >
                  {/* Slot Number Tag */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: "6px",
                      left: "8px",
                      backgroundColor: "#7A1626",
                      color: "#FFFFFF",
                      borderRadius: "6px",
                      px: "6px !important",
                      py: "1px !important",
                      fontSize: "10px",
                      fontFamily: "Delight, sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    #{idx + 1}
                  </Box>

                  {/* Remove Button */}
                  <IconButton
                    size="small"
                    onClick={() => onRemoveSlot(idx)}
                    aria-label={`Remove ${item.name}`}
                    sx={{
                      position: "absolute",
                      top: "4px",
                      right: "4px",
                      width: "22px",
                      height: "22px",
                      backgroundColor: "rgba(122, 22, 38, 0.1)",
                      color: "#7A1626",
                      "&:hover": {
                        backgroundColor: "#7A1626",
                        color: "#FFFFFF",
                      },
                    }}
                  >
                    <CloseIcon sx={{ fontSize: "14px" }} />
                  </IconButton>

                  {/* Image */}
                  <Box
                    sx={{
                      position: "relative",
                      width: { xs: "56px", sm: "64px" },
                      height: { xs: "56px", sm: "64px" },
                      borderRadius: "10px",
                      overflow: "hidden",
                      mt: "8px !important",
                      mb: "8px !important",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      style={{ objectFit: "cover" }}
                    />
                  </Box>

                  {/* Title */}
                  <Typography
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: { xs: "12px", sm: "13px" },
                      fontWeight: 500,
                      color: "#350006",
                      lineHeight: 1.25,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      mb: "2px !important",
                    }}
                  >
                    {item.name}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "11px",
                      color: "#888888",
                    }}
                  >
                    ₹{item.price}
                  </Typography>
                </Box>
              </Grid>
            );
          }

          // Empty Slot
          return (
            <Grid size={{ xs: 6, sm: 4, md: 4 }} key={`empty-slot-${idx}`}>
              <Box
                sx={{
                  backgroundColor: "rgba(240, 213, 216, 0.2)",
                  borderRadius: "14px",
                  p: { xs: "10px !important", sm: "12px !important" },
                  border: "2px dashed #D1960F",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  minHeight: { xs: "140px", sm: "155px" },
                  color: "#7A1626",
                }}
              >
                <Box
                  sx={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(209, 150, 15, 0.2)",
                    color: "#D1960F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 700,
                    mb: "8px !important",
                  }}
                >
                  {idx + 1}
                </Box>
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#7A1626",
                    mb: "2px !important",
                  }}
                >
                  Slot #{idx + 1}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "11px",
                    color: "#999999",
                  }}
                >
                  Select from menu
                </Typography>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
