"use client";

import React from "react";
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  FormControl,
  Select,
  MenuItem,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import SortIcon from "@mui/icons-material/Sort";

export default function OccasionFilterBar({
  tags = [],
  activeTag = "All",
  onTagChange,
  searchTerm = "",
  onSearchChange,
  sortBy = "featured",
  onSortChange,
  totalCount = 0,
}) {
  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        p: { xs: "14px !important", sm: "18px !important", md: "22px !important" },
        borderRadius: "14px",
        border: "1px solid #F0D5D8",
        boxShadow: "0 4px 18px rgba(53, 0, 6, 0.04)",
        mb: { xs: "24px !important", md: "32px !important" },
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        alignItems={{ xs: "stretch", md: "center" }}
        justifyContent="space-between"
        sx={{ gap: { xs: "14px !important", md: "16px !important" } }}
      >
        {/* Search Input */}
        <TextField
          placeholder="Search boxes by name or snack item..."
          value={searchTerm}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          size="small"
          sx={{
            flex: { md: 1 },
            maxWidth: { md: "460px" },
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              fontFamily: "Delight, sans-serif",
              fontSize: "14px",
              backgroundColor: "#FAFAF8",
              "&:hover fieldset": {
                borderColor: "#7A1626",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#550011",
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#7A1626", fontSize: 20 }} />
              </InputAdornment>
            ),
            endAdornment: searchTerm ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => onSearchChange && onSearchChange("")}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          }}
        />

        {/* Controls: Count & Sort */}
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          justifyContent={{ xs: "space-between", md: "flex-end" }}
        >
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "13px",
              color: "#7A1626",
              fontWeight: 600,
            }}
          >
            {totalCount} {totalCount === 1 ? "Box" : "Boxes"} Available
          </Typography>

          <FormControl size="small" sx={{ minWidth: 170 }}>
            <Select
              value={sortBy}
              onChange={(e) => onSortChange && onSortChange(e.target.value)}
              displayEmpty
              startAdornment={
                <SortIcon
                  sx={{ color: "#7A1626", fontSize: 18, mr: 0.8 }}
                />
              }
              sx={{
                borderRadius: "8px",
                fontFamily: "Delight, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                backgroundColor: "#FAFAF8",
                "& .MuiSelect-select": {
                  py: 1,
                },
              }}
            >
              <MenuItem value="featured">Featured Curations</MenuItem>
              <MenuItem value="price-low">Price: Low to High</MenuItem>
              <MenuItem value="price-high">Price: High to Low</MenuItem>
              <MenuItem value="rating">Highest Rated</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      {/* Optional Tag Filter Chips */}
      {tags && tags.length > 0 && (
        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          useFlexGap
          sx={{ mt: 2, pt: 2, borderTop: "1px solid #F5ECEE" }}
        >
          {tags.map((tag) => {
            const isSelected = activeTag === tag;
            return (
              <Chip
                key={tag}
                label={tag}
                clickable
                onClick={() => onTagChange && onTagChange(tag)}
                size="small"
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "12px",
                  fontWeight: isSelected ? 700 : 500,
                  backgroundColor: isSelected ? "#550011" : "#F5ECEE",
                  color: isSelected ? "#FFFFFF" : "#350006",
                  "&:hover": {
                    backgroundColor: isSelected ? "#350006" : "#E8D8DB",
                  },
                }}
              />
            );
          })}
        </Stack>
      )}
    </Box>
  );
}
