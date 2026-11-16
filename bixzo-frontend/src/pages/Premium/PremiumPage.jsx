
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  InputBase,
  Chip,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { BoxHero } from "@/components/BoxPage";

const products = [
  {
    id: 1,
    name: "Choco Chip Cookie Trio",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
    category: "Cookies",
    type: "Veg",
  },
  {
    id: 2,
    name: "Butter PopCorn Cup",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600",
    category: "Rolls & More",
    type: "Veg",
  },
  {
    id: 3,
    name: "Grain Biscuits",
    price: 69,
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600",
    category: "Cookies",
    type: "Veg",
  },
  {
    id: 4,
    name: "Chocolate Cookies",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    category: "Cookies",
    type: "Veg",
  },
  {
    id: 5,
    name: "Fresh Popcorn",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=600",
    category: "Rolls & More",
    type: "Veg",
  },
  {
    id: 6,
    name: "Butter Cookies",
    price: 69,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    category: "Cookies",
    type: "Veg",
  },
];

const categories = [
  { name: "Veg Sandwich", icon: "🥪" },
  { name: "Veg Burger", icon: "🍔" },
  { name: "Veg Samosa", icon: "🥟" },
  { name: "Cookies", icon: "🍪" },
  { name: "Rolls & More", icon: "🍟" },
];

export default function PremiumPage() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("Veg");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("low");
  const [activeProduct, setActiveProduct] = useState(2);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === "All" || product.type === selectedType;

      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      return matchesSearch && matchesType && matchesCategory;
    });

    return [...result].sort((a, b) =>
      sortBy === "low"
        ? a.price - b.price
        : b.price - a.price
    );
  }, [search, selectedType, selectedCategory, sortBy]);

  return (
    <>
      {/* Hero Section */}
      <BoxHero
        title={"Little\nSmiles."}
        subtitle="Fun favourites curated for little ones."
        frontImage="/kids.svg"
        frontImageAlt="Kids enjoying BIXZO treats"
      />

      {/* Product Listing Section */}
      <Box
        sx={{
          width: "100%",

          backgroundImage: "url('/cart.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          pt: "34px !important",
          pb: "46px !important",
          overflow: "hidden",
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            maxWidth: "1200px !important",
            px: {
              xs: "16px !important",
              sm: "22px !important",
              md: "28px !important",
            },
            mx: "auto !important",
          }}
        >
          {/* Search */}
          <Paper
            elevation={0}
            sx={{
              height: "40px",
              display: "flex",
              alignItems: "center",
              backgroundColor: "#FFFFFF",
              borderRadius: "30px",
              px: "14px !important",
              mb: "12px !important",
            }}
          >
            <SearchIcon
              sx={{
                color: "#FFFFFF",
                backgroundColor: "#550011",
                borderRadius: "50%",
                fontSize: "17px",
                padding: "3px !important",
              }}
            />

            <InputBase
              fullWidth
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search......"
              sx={{
                ml: "7px !important",
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                color: "#550011",
                "& input::placeholder": {
                  color: "#8C555E",
                  opacity: 1,
                },
              }}
            />
          </Paper>

          {/* Veg / Non-Veg Filter and Sort */}
          <Box
            sx={{
              minHeight: "56px",
              backgroundColor: "#550011",
              borderRadius: "35px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: "14px !important",
              py: "8px !important",
              gap: "8px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              {["All", "Veg", "Non-Veg", "Egg"].map((type) => {
                const active = selectedType === type;

                return (
                  <Button
                    key={type}
                    onClick={() => {
                      setSelectedType(type);
                      setSelectedCategory("");
                    }}
                    sx={{
                      minWidth: "70px",
                      height: "29px",
                      padding: "0px 17px !important",
                      borderRadius: "22px",
                      border: active
                        ? "1px solid #FFFFFF"
                        : "1px solid rgba(255,255,255,0.3)",
                      backgroundColor: active ? "#FFFFFF" : "transparent",
                      color: active ? "#550011" : "#FFFFFF",
                      fontFamily: "Alga, serif",
                      fontSize: "11px",
                      fontWeight: 400,
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#FFFFFF",
                        color: "#550011",
                      },
                    }}
                  >
                    {type}
                  </Button>
                );
              })}
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                flexShrink: 0,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                Sort by
              </Typography>

              <FormControl size="small">
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  IconComponent={KeyboardArrowDownIcon}
                  sx={{
                    height: "30px",
                    minWidth: "94px",
                    color: "#FFFFFF",
                    borderRadius: "20px",
                    fontFamily: "Alga, serif",
                    fontSize: "11px",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "1px solid rgba(255,255,255,0.4)",
                    },
                    "& .MuiSelect-select": {
                      padding: "5px 25px 5px 12px !important",
                    },
                    "& .MuiSvgIcon-root": {
                      color: "#FFFFFF",
                      fontSize: "15px",
                    },
                  }}
                >
                  <MenuItem value="low">Low to High</MenuItem>
                  <MenuItem value="high">High to Low</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          {/* Category Filters */}
          <Box
            sx={{
              width: "94%",
              minHeight: "46px",
              backgroundColor: "#FFFFFF",
              borderRadius: "0px 0px 30px 30px",
              display: "flex",
              alignItems: "center",
              gap: "9px",
              px: "16px !important",
              py: "7px !important",
              mx: "auto !important",
              overflowX: "auto",
              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            {categories.map((category) => {
              const active = selectedCategory === category.name;

              return (
                <Chip
                  key={category.name}
                  onClick={() =>
                    setSelectedCategory(
                      active ? "" : category.name
                    )
                  }
                  icon={
                    <Box
                      component="span"
                      sx={{
                        fontSize: "14px",
                        ml: "5px !important",
                      }}
                    >
                      {category.icon}
                    </Box>
                  }
                  label={category.name}
                  sx={{
                    height: "29px",
                    flexShrink: 0,
                    backgroundColor: active ? "#550011" : "#F5F5F5",
                    color: active ? "#FFFFFF" : "#333333",
                    borderRadius: "20px",
                    fontFamily: "Alga, serif",
                    fontSize: "11px",
                    "& .MuiChip-label": {
                      padding: "0px 10px 0px 5px !important",
                    },
                    "&:hover": {
                      backgroundColor: "#550011",
                      color: "#FFFFFF",
                    },
                  }}
                />
              );
            })}
          </Box>





          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(1, minmax(0, 1fr))",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))",
              },
              gap: {
                xs: "18px",
                sm: "20px",
                md: "20px",
              },
              mt: "32px !important",
              width: "100%",
              justifyItems: "center",
            }}
          >
            {filteredProducts.map((product) => {
              const active = activeProduct === product.id;

              return (
                <Paper
                  key={product.id}
                  elevation={0}
                  onClick={() => setActiveProduct(product.id)}
                  sx={{
                    width: "100%",
                    maxWidth: "100%",
                    height: {
                      xs: "auto",
                      sm: "270px",
                      md: "270px",
                    },
                    minHeight: {
                      xs: "270px",
                      sm: "270px",
                      md: "270px",
                    },
                    backgroundColor: active ? "#550011" : "#FFFFFF",
                    borderRadius: "12px",
                    padding: "10px 12px 14px !important",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    cursor: "pointer",
                    boxShadow: "0px 5px 22px rgba(60,0,10,0.08)",
                    transition: "background-color 0.2s ease",
                  }}
                >
                  {/* Product Image */}
                  <Box
                    component="img"
                    src={product.image}
                    alt={product.name}
                    sx={{
                      width: "100%",
                      height: {
                        xs: "150px",
                        sm: "125px",
                        md: "125px",
                      },
                      borderRadius: "23px",
                      objectFit: "cover",
                      display: "block",
                      flexShrink: 0,
                    }}
                  />

                  {/* Product Name */}
                  <Typography
                    sx={{
                      width: "100%",
                      textAlign: "center",
                      fontFamily: "Alga, serif",
                      fontSize: {
                        xs: "18px",
                        sm: "16px",
                        md: "16px",
                      },
                      fontWeight: 400,
                      fontStyle: "normal",
                      color: active ? "#FFFFFF" : "#171313",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      mt: "19px !important",
                      mb: "10px !important",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {product.name}
                  </Typography>

                  {/* Price + Pack Details - Single Line */}
                  <Typography
                    sx={{
                      width: "100%",
                      textAlign: "center",
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: {
                        xs: "10px",
                        sm: "10px",
                        md: "10px",
                      },
                      fontWeight: 400,
                      fontStyle: "normal",
                      color: active ? "#FFFFFF" : "#555555",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "clip",
                      mt: "2px !important",
                      mb: "auto !important",
                    }}
                  >
                    ₹{product.price} - Per pack - Minimum 10 cups
                  </Typography>

                  {/* Add To Cart Button */}
                  <Button
                    fullWidth
                    onClick={(event) => {
                      event.stopPropagation();
                      console.log("Added to cart:", product);
                    }}
                    endIcon={<AddIcon />}
                    sx={{
                      width: "90%",
                      maxWidth: "100%",
                      height: "33px",
                      minHeight: "33px",
                      padding: "0px 10px !important",
                      borderRadius: "44px",
                      backgroundColor: active ? "#FFFFFF" : "#550011",
                      color: active ? "#550011" : "#FFFFFF",
                      fontFamily: "Alga, serif",
                      fontSize: "12px",
                      fontWeight: 400,
                      fontStyle: "normal",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      textTransform: "none",
                      boxShadow: "none",
                      mt: "12px !important",
                      "& .MuiButton-endIcon": {
                        marginLeft: "8px !important",
                      },
                      "&:hover": {
                        backgroundColor: active ? "#FFFFFF" : "#550011",
                        color: active ? "#550011" : "#FFFFFF",
                        boxShadow: "none",
                      },
                    }}
                  >
                    Add To Cart
                  </Button>
                </Paper>
              );
            })}
          </Box>



          {filteredProducts.length === 0 && (
            <Typography
              sx={{
                textAlign: "center",
                fontFamily: "Alga, serif",
                fontSize: "20px",
                color: "#550011",
                mt: "40px !important",
              }}
            >
              No products found
            </Typography>
          )}
        </Container>
      </Box>
    </>
  );
}
