"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Box,
  Typography,
  Grid,
  Stack,
  Button,
  Chip,
  Paper,
  InputBase,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import {
  SearchIcon,
  AddIcon,
  CheckCircleIcon,
  ExpandMoreIcon,
  SparklesIcon,
} from "./MixzoIcons";
import MixzoSlotTray from "./MixzoSlotTray";
import MixzoOrderSummary from "./MixzoOrderSummary";
import {
  mixzoProducts,
  mixzoCategories,
  mixzoDietTypes,
  MIXZO_SLOTS_COUNT,
  MIXZO_BASE_PRICE,
} from "./mixzoData";

export default function MixzoBuilder({
  slots,
  onAddSlot,
  onRemoveSlot,
  onClearSlots,
  builderRef,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDiet, setSelectedDiet] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  // Filter products based on search, category, diet, and sort
  const filteredProducts = useMemo(() => {
    let list = mixzoProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCat =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesDiet =
        selectedDiet === "All" || product.type === selectedDiet;

      return matchesSearch && matchesCat && matchesDiet;
    });

    if (sortBy === "price-low") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [searchTerm, selectedCategory, selectedDiet, sortBy]);

  const filledCount = slots.filter(Boolean).length;
  const isTrayFull = filledCount >= MIXZO_SLOTS_COUNT;

  // Check how many times an item is in the tray
  const getItemCountInSlots = (productId) => {
    return slots.filter((item) => item && item.id === productId).length;
  };

  return (
    <Box
      ref={builderRef}
      id="mixzo-builder"
      sx={{
        py: { xs: "32px !important", md: "52px !important" },
        px: {
          xs: "16px !important",
          sm: "24px !important",
          md: "32px !important",
        },
      }}
    >
      {/* Builder Header */}
      <Box sx={{ mb: { xs: "24px !important", md: "36px !important" } }}>
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: "12px",
            fontWeight: 700,
            color: "#7A1626",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            mb: "6px !important",
          }}
        >
          Interactive Box Studio
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "20px", sm: "24px", md: "28px" },
            color: "#350006",
            fontWeight: 400,
            m: "0 !important",
          }}
        >
          Curate Your 6-Compartment Selection
        </Typography>
      </Box>

      {/* Main Grid: Responsive Grid size={{ xs: 12, md: 6 }} */}
      <Grid container spacing={{ xs: 3, md: 4 }} alignItems="flex-start">
        {/* Left Column: Menu Catalog (Grid size={{ xs: 12, md: 6 }}) */}
        <Grid size={{ xs: 12, md: 6 }}>
          {/* Search & Sort Row */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            alignItems={{ xs: "stretch", sm: "center" }}
            sx={{ mb: { xs: "14px !important", md: "18px !important" } }}
          >
            {/* Search Box */}
            <Paper
              elevation={0}
              sx={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                backgroundColor: "#FFFFFF",
                borderRadius: "30px",
                border: "1.5px solid #F0D5D8",
                px: "14px !important",
                py: "4px !important",
                height: "44px",
                "&:focus-within": {
                  borderColor: "#7A1626",
                },
              }}
            >
              <SearchIcon
                sx={{
                  color: "#FFFFFF",
                  backgroundColor: "#7A1626",
                  borderRadius: "50%",
                  fontSize: "18px",
                  p: "3px !important",
                }}
              />
              <InputBase
                fullWidth
                placeholder="Search cookies, popcorn, chaat, nuts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  ml: "10px !important",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "13px",
                  color: "#350006",
                }}
              />
            </Paper>

            {/* Sort Select */}
            <FormControl size="small" sx={{ minWidth: "140px" }}>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                IconComponent={ExpandMoreIcon}
                sx={{
                  height: "44px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "30px",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "12px",
                  color: "#350006",
                  border: "1px solid #F0D5D8",
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                }}
              >
                <MenuItem value="featured">Featured Snacks</MenuItem>
                <MenuItem value="price-low">Price: Low to High</MenuItem>
                <MenuItem value="price-high">Price: High to Low</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          {/* Diet Filter Pills */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "wrap",
              mb: { xs: "12px !important", md: "16px !important" },
            }}
          >
            {mixzoDietTypes.map((diet) => {
              const active = selectedDiet === diet;
              return (
                <Button
                  key={diet}
                  onClick={() => setSelectedDiet(diet)}
                  size="small"
                  sx={{
                    borderRadius: "20px",
                    px: "14px !important",
                    py: "4px !important",
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    fontWeight: active ? 700 : 500,
                    textTransform: "none",
                    backgroundColor: active ? "#7A1626" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#7A1626",
                    border: "1px solid",
                    borderColor: active ? "#7A1626" : "#F0D5D8",
                    "&:hover": {
                      backgroundColor: active ? "#550011" : "#F8EAEB",
                    },
                  }}
                >
                  {diet === "All" ? "All Diets" : diet}
                </Button>
              );
            })}
          </Box>

          {/* Category Tabs */}
          <Box
            sx={{
              display: "flex",
              gap: "8px",
              overflowX: "auto",
              pb: "8px !important",
              mb: { xs: "18px !important", md: "24px !important" },
              "&::-webkit-scrollbar": { height: "4px" },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#E0CCD0",
                borderRadius: "4px",
              },
            }}
          >
            {mixzoCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <Chip
                  key={cat}
                  label={cat}
                  onClick={() => setSelectedCategory(cat)}
                  sx={{
                    borderRadius: "16px",
                    fontFamily: "Delight, sans-serif",
                    fontSize: "12px",
                    fontWeight: active ? 700 : 500,
                    backgroundColor: active ? "#350006" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#444444",
                    border: "1px solid",
                    borderColor: active ? "#350006" : "#E8D5D8",
                    flexShrink: 0,
                    cursor: "pointer",
                    "&:hover": {
                      backgroundColor: active ? "#350006" : "#F8EAEB",
                    },
                  }}
                />
              );
            })}
          </Box>

          {/* Snack Count Info */}
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "12px",
              color: "#777777",
              mb: { xs: "12px !important", md: "16px !important" },
            }}
          >
            Showing {filteredProducts.length} delicious snacks available for
            your MIXZO box
          </Typography>

          {/* Snack Items Grid: 2 columns on tablet/desktop, 1 on small mobile */}
          <Grid container spacing={{ xs: 2, sm: 2.5 }}>
            {filteredProducts.map((product) => {
              const countInSlots = getItemCountInSlots(product.id);
              const isSelected = countInSlots > 0;

              return (
                <Grid size={{ xs: 12, sm: 6 }} key={product.id}>
                  <Box
                    sx={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "16px",
                      p: { xs: "14px !important", sm: "16px !important" },
                      border: "1.5px solid",
                      borderColor: isSelected ? "#D1960F" : "#F0D5D8",
                      boxShadow: isSelected
                        ? "0 6px 20px rgba(209, 150, 15, 0.15)"
                        : "0 2px 10px rgba(53, 0, 6, 0.04)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      height: "100%",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        borderColor: "#7A1626",
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 24px rgba(53, 0, 6, 0.08)",
                      },
                    }}
                  >
                    <Box>
                      {/* Product Image & Badges */}
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          height: { xs: "150px", sm: "135px" },
                          borderRadius: "12px",
                          overflow: "hidden",
                          mb: "12px !important",
                        }}
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 600px) 100vw, 300px"
                          style={{ objectFit: "cover" }}
                        />

                        {/* Top Left Badge */}
                        {product.badge && (
                          <Chip
                            icon={
                              <SparklesIcon
                                sx={{
                                  fontSize: "12px",
                                  color: "#350006 !important",
                                }}
                              />
                            }
                            label={product.badge}
                            size="small"
                            sx={{
                              position: "absolute",
                              top: "8px",
                              left: "8px",
                              backgroundColor: "#FCD878",
                              color: "#350006",
                              fontWeight: 700,
                              fontSize: "10px",
                              fontFamily: "Delight, sans-serif",
                              height: "22px",
                            }}
                          />
                        )}

                        {/* Diet Pill */}
                        <Box
                          sx={{
                            position: "absolute",
                            bottom: "8px",
                            right: "8px",
                            backgroundColor:
                              product.type === "Veg"
                                ? "#2E7D32"
                                : product.type === "Egg"
                                  ? "#ED6C02"
                                  : "#D32F2F",
                            color: "#FFFFFF",
                            px: "8px !important",
                            py: "2px !important",
                            borderRadius: "10px",
                            fontSize: "10px",
                            fontFamily: "Delight, sans-serif",
                            fontWeight: 700,
                          }}
                        >
                          {product.type}
                        </Box>
                      </Box>

                      {/* Title & Calorie Tag */}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        spacing={1}
                        sx={{ mb: "4px !important" }}
                      >
                        <Typography
                          variant="h4"
                          sx={{
                            fontFamily: "Alga, serif",
                            fontSize: { xs: "15px", sm: "16px" },
                            fontWeight: 500,
                            color: "#350006",
                            lineHeight: 1.3,
                          }}
                        >
                          {product.name}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "Delight, sans-serif",
                            fontSize: "11px",
                            color: "#888888",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {product.calories}
                        </Typography>
                      </Stack>

                      {/* Description */}
                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: "12px",
                          color: "#666666",
                          lineHeight: 1.5,
                          mb: "12px !important",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {product.description}
                      </Typography>
                    </Box>

                    {/* Footer: Price + Add Button */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ pt: "8px !important", borderTop: "1px solid #FAFAF8" }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "Alga, serif",
                          fontSize: "16px",
                          fontWeight: 600,
                          color: "#7A1626",
                        }}
                      >
                        ₹{product.price}
                      </Typography>

                      <Button
                        size="small"
                        disabled={isTrayFull}
                        onClick={() => onAddSlot(product)}
                        startIcon={
                          isSelected ? (
                            <CheckCircleIcon sx={{ fontSize: "14px" }} />
                          ) : (
                            <AddIcon sx={{ fontSize: "14px" }} />
                          )
                        }
                        sx={{
                          backgroundColor: isSelected
                            ? "#D1960F"
                            : isTrayFull
                              ? "#E0E0E0"
                              : "#7A1626",
                          color: isSelected ? "#350006" : "#FFFFFF",
                          fontFamily: "Delight, sans-serif",
                          fontSize: "12px",
                          fontWeight: 700,
                          borderRadius: "20px",
                          px: "14px !important",
                          py: "6px !important",
                          textTransform: "none",
                          "&:hover": {
                            backgroundColor: isSelected
                              ? "#FCD878"
                              : "#550011",
                          },
                        }}
                      >
                        {isSelected
                          ? `Added (${countInSlots})`
                          : isTrayFull
                            ? "Box Full"
                            : "+ Add to Box"}
                      </Button>
                    </Stack>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Grid>

        {/* Right Column: 6-Slot Tray + Order Summary (Grid size={{ xs: 12, md: 6 }}) */}
        <Grid size={{ xs: 12, md: 6 }}>
          {/* Visual 6-Slot Tray */}
          <MixzoSlotTray
            slots={slots}
            maxSlots={MIXZO_SLOTS_COUNT}
            onRemoveSlot={onRemoveSlot}
            onClearSlots={onClearSlots}
          />

          {/* Sticky Order Summary */}
          <MixzoOrderSummary
            slots={slots}
            maxSlots={MIXZO_SLOTS_COUNT}
            pricePerBox={MIXZO_BASE_PRICE}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
