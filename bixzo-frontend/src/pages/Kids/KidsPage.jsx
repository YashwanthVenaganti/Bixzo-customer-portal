"use client";

import React, { useState, useMemo, useEffect } from "react";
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
import { useRouter } from "next/router";
import { BoxHero } from "@/components/BoxPage";
import { Utensils, Leaf, Drumstick, Egg } from "lucide-react";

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
  {
    id: 7,
    name: "Red Velvet Cookies",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600",
    category: "Cookies",
    type: "Veg",
  },
  {
    id: 8,
    name: "Classic Salted Popcorn",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=600",
    category: "Rolls & More",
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

const DietaryIcon = ({ type }) => {
  const iconProps = {
    size: 16,
    strokeWidth: 1.8,
  };

  switch (type) {
    case "All":
      return <Utensils {...iconProps} />;

    case "Veg":
      return <Leaf {...iconProps} />;

    case "Non-Veg":
      return <Drumstick {...iconProps} />;

    case "Egg":
      return <Egg {...iconProps} />;

    default:
      return null;
  }
};

export default function KidsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("Veg");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("low");

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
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
      sortBy === "low" ? a.price - b.price : b.price - a.price
    );
  }, [search, selectedType, selectedCategory, sortBy]);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <BoxHero
        title={"Little\nSmiles."}
        subtitle="Fun favourites curated for little ones."
        frontImage="/kids.svg"
        frontImageAlt="Kids enjoying BIXZO treats"
      />

      <Box
        sx={{
          width: "100%",
          backgroundColor: "#FDF6F0",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          pt: "0px !important",
          pb: {
            xs: "36px !important",
            sm: "44px !important",
            md: "56px !important",
          },
        }}
      >
        {/* FULL-WIDTH STICKY SEARCH + FILTER + CATEGORY BAR */}
        <Box
          sx={{
            position: "sticky",
            top: isScrolled
              ? {
                xs: "56px !important",
                md: "64px !important",
              }
              : {
                xs: "64px !important",
                md: "80px !important",
              },
            zIndex: 20,
            width: "calc(100% - 8px) !important",
            backgroundColor: "#FDF6F0",
            pt: isScrolled ? "0px !important" : "32px !important",
            pb: "12px !important",
            ml: "4px !important",
            mr: "4px !important",
            px: "0px !important",
            boxSizing: "border-box",
            transition: "top 0.25s ease, padding-top 0.25s ease",
          }}
        >
          {/* Row 1: Search Bar */}
          <Paper
            elevation={0}
            sx={{
              width: "100% !important",
              height: {
                xs: "50px !important",
                sm: "55px !important",
                md: "50px !important",
              },
              display: "flex !important",
              alignItems: "center !important",
              backgroundColor: "#FFFFFF !important",
              border: "none !important",
              borderRadius: "8px !important",
              overflow: "hidden",
              px: {
                xs: "12px !important",
                sm: "22px !important",
                md: "30px !important",
              },
              m: "0px !important",
              boxShadow: "0px 4px 35px 0px #D4D4D440 !important",
              boxSizing: "border-box",
              position: "relative",

              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                border: "1px solid rgba(79, 21, 36, 0.35)",
                borderRadius: "8px !important",
                pointerEvents: "none",
                boxSizing: "border-box",
              },
            }}
          >
            <SearchIcon
              sx={{
                color: "#FFFFFF !important",
                backgroundColor: "#550011 !important",
                borderRadius: "50% !important",
                fontSize: {
                  xs: "19px",
                  sm: "20px",
                  md: "21px",
                },
                padding: "3px !important",
                flexShrink: 0,
              }}
            />

            <InputBase
              fullWidth
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search......"
              sx={{
                ml: "7px !important",
                fontFamily: "'Cormorant Garamond', serif !important",
                fontWeight: "400 !important",
                fontStyle: "normal !important",
                fontSize: {
                  xs: "13.5px !important",
                  sm: "14.5px !important",
                  md: "15.5px !important",
                },
                lineHeight: "100% !important",
                letterSpacing: "0% !important",
                color: "#750015 !important",

                "& input::placeholder": {
                  fontFamily: "'Cormorant Garamond', serif !important",
                  fontWeight: "400 !important",
                  fontStyle: "normal !important",
                  fontSize: {
                    xs: "13.5px !important",
                    sm: "14.5px !important",
                    md: "15.5px !important",
                  },
                  lineHeight: "100% !important",
                  letterSpacing: "0% !important",
                  color: "#750015 !important",
                  opacity: "1 !important",
                },
              }}
            />
          </Paper>

          {/* Row 2: Dietary & Sort Filter Bar */}
          <Box
            sx={{
              width: "100% !important",
              minHeight: {
                xs: "auto",
                md: "50px",
              },
              backgroundColor: "#4F1524 !important",
              borderRadius: "8px !important",
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              alignItems: {
                xs: "stretch",
                md: "center",
              },
              justifyContent: "space-between",
              px: {
                xs: "12px !important",
                sm: "22px !important",
                md: "30px !important",
              },
              py: {
                xs: "12px !important",
                sm: "12px !important",
                md: "8px !important",
              },
              m: "0px !important",
              gap: {
                xs: "12px",
                md: "8px",
              },
              boxShadow: "0px 4px 25px 0px #E0E0E040",
              boxSizing: "border-box",
              mt: "20px !important",
            }}
          >
            {/* Veg / Non-Veg / Egg Filters */}
            <Box
              sx={{
                width: {
                  xs: "100%",
                  md: "auto",
                },
                display: "flex",
                alignItems: "center",
                justifyContent: {
                  xs: "center",
                  md: "flex-start",
                },
                gap: {
                  xs: "7px",
                  sm: "8px",
                  md: "10px",
                },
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
                      width: {
                        xs: "calc(50% - 4px)",
                        sm: "auto",
                        md: "auto",
                      },
                      minWidth: {
                        xs: "0 !important",
                        sm: type === "All" ? "84px" : "104px",
                        md: type === "All" ? "80px" : "98px",
                      },
                      height: {
                        xs: "38px",
                        sm: "42px",
                        md: "35px",
                      },
                      padding: {
                        xs: "0px 12px !important",
                        sm: "0px 16px !important",
                        md: "0px 16px !important",
                      },
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "7px",
                      borderRadius: "44px !important",
                      border: "0.5px solid #FFFFFF8C !important",
                      backgroundColor: active
                        ? "#FFFFFF !important"
                        : "transparent !important",
                      color: active
                        ? "#4F1524 !important"
                        : "#FFFFFF !important",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: {
                        xs: "13px",
                        sm: "14px",
                        md: "15px",
                      },
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      textTransform: "none",
                      boxSizing: "border-box",
                      whiteSpace: "nowrap",
                      transition: "all 0.25s ease-in-out",

                      "&:hover": {
                        backgroundColor: "#FFFFFF !important",
                        color: "#4F1524 !important",
                        border: "0.5px solid #FFFFFF8C !important",
                      },

                      "& svg": {
                        width: "16px",
                        height: "16px",
                        flexShrink: 0,
                      },
                    }}
                  >
                    <DietaryIcon type={type} />

                    <Box component="span" sx={{ lineHeight: 1 }}>
                      {type}
                    </Box>
                  </Button>
                );
              })}

            </Box>

            {/* Sort By */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: {
                  xs: "flex-end",
                  md: "flex-start",
                },
                gap: {
                  xs: "8px",
                  md: "12px",
                },
                flexShrink: 0,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif !important",
                  fontWeight: 300,
                  fontStyle: "normal",
                  fontSize: {
                    xs: "14px",
                    sm: "15px",
                    md: "16px",
                  },
                  lineHeight: "100%",
                  letterSpacing: "0%",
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
                  renderValue={(selected) => (
                    <Box
                      sx={{
                        width: "100%",
                        textAlign: "center",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {selected === "low" ? "Low to High" : "High to Low"}
                    </Box>
                  )}
                  sx={{
                    width: {
                      xs: "112px",
                      sm: "120px",
                      md: "140px",
                    },
                    minWidth: {
                      xs: "112px",
                      sm: "120px",
                      md: "140px",
                    },
                    height: {
                      xs: "38px",
                      sm: "42px",
                      md: "35px",
                    },
                    color: "#FFFFFF !important",
                    backgroundColor: "rgba(255, 255, 255, 0.06) !important",
                    borderRadius: "44px !important",
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontWeight: "400 !important",
                    fontSize: {
                      xs: "13px",
                      sm: "14px",
                      md: "15px",
                    },
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    boxSizing: "border-box",
                    transition: "all 0.25s ease-in-out",

                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "0.5px solid #FFFFFF8C !important",
                    },

                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.14) !important",
                    },

                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      border: "0.5px solid #FFFFFF !important",
                    },

                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      border: "0.5px solid #FFFFFF !important",
                    },

                    "&& .MuiSelect-select": {
                      display: "flex !important",
                      alignItems: "center !important",
                      justifyContent: "center !important",
                      textAlign: "center !important",
                      paddingLeft: "12px !important",
                      paddingRight: "28px !important",
                      paddingTop: "0px !important",
                      paddingBottom: "0px !important",
                      width: "100% !important",
                      boxSizing: "border-box !important",
                    },

                    "& .MuiSelect-icon": {
                      color: "#FFFFFF !important",
                      fontSize: "18px !important",
                      right: "10px !important",
                      top: "calc(50% - 9px) !important",
                      transition: "transform 0.25s ease",
                    },

                    "& .MuiSelect-iconOpen": {
                      transform: "rotate(180deg)",
                    },
                  }}
                  MenuProps={{
                    disableScrollLock: true,
                    anchorOrigin: {
                      vertical: "bottom",
                      horizontal: "center",
                    },
                    transformOrigin: {
                      vertical: "top",
                      horizontal: "center",
                    },
                    PaperProps: {
                      sx: {
                        mt: "6px",
                        borderRadius: "16px",
                        backgroundColor: "#FFFFFF !important",
                        border: "1px solid rgba(79, 21, 36, 0.16)",
                        boxShadow: "0px 10px 26px rgba(79, 21, 36, 0.18)",
                        minWidth: {
                          xs: "112px",
                          sm: "120px",
                          md: "140px",
                        },
                        "& .MuiList-root": {
                          padding: "5px !important",
                          display: "flex",
                          flexDirection: "column",
                          gap: "3px",
                        },
                        "& .MuiMenuItem-root": {
                          display: "flex !important",
                          alignItems: "center !important",
                          justifyContent: "center !important",
                          textAlign: "center !important",
                          width: "100% !important",
                          px: "12px !important",
                          py: "8px !important",
                          borderRadius: "11px",
                          fontFamily: "'Cormorant Garamond', serif !important",
                          fontSize: {
                            xs: "13px",
                            sm: "14px",
                            md: "15px",
                          },
                          color: "#292020 !important",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            backgroundColor: "#FDF6F0 !important",
                            color: "#4F1524 !important",
                          },
                          "&.Mui-selected": {
                            backgroundColor: "#4F1524 !important",
                            color: "#FFFFFF !important",
                            "&:hover": {
                              backgroundColor: "#650015 !important",
                              color: "#FFFFFF !important",
                            },
                          },
                        },
                      },
                    },
                  }}
                >
                  <MenuItem
                    value="low"
                    sx={{
                      justifyContent: "center !important",
                      textAlign: "center !important",
                    }}
                  >
                    Low to High
                  </MenuItem>

                  <MenuItem
                    value="high"
                    sx={{
                      justifyContent: "center !important",
                      textAlign: "center !important",
                    }}
                  >
                    High to Low
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          {/* Row 3: Category Pill Strip */}
          <Box
            sx={{
              width: "100% !important",
              height: {
                xs: "60px",
                sm: "64px",
                md: "40px",
              },
              minHeight: {
                xs: "60px",
                sm: "64px",
                md: "40px",
              },
              backgroundColor: "#FFFFFF",
              borderRadius: "8px !important",
              display: "flex",
              alignItems: "center",
              gap: {
                xs: "7px",
                sm: "8px",
                md: "9px",
              },
              px: {
                xs: "10px !important",
                sm: "13px !important",
                md: "16px !important",
              },
              py: "7px !important",
              mx: "0px !important",
              overflowX: "auto",
              overflowY: "hidden",
              boxShadow: "0px 4px 35px 0px #D4D4D440",
              boxSizing: "border-box",
              scrollbarWidth: "none",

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
                    setSelectedCategory(active ? "" : category.name)
                  }
                  label={category.name}
                  sx={{
                    height: {
                      xs: "44px",
                      md: "35px",
                    },
                    flexShrink: 0,
                    backgroundColor: active
                      ? "#550011 !important"
                      : "#F5F5F5 !important",
                    color: active
                      ? "#FFFFFF !important"
                      : "#333333 !important",
                    borderRadius: "44px",
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: {
                      xs: "13px",
                      sm: "14px",
                      md: "15px",
                    },
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    boxSizing: "border-box",

                    "& .MuiChip-label": {
                      padding: {
                        xs: "0px 15px !important",
                        md: "0px 20px !important",
                      },
                    },

                    "&:hover": {
                      backgroundColor: "#550011 !important",
                      color: "#FFFFFF !important",
                    },
                  }}
                />
              );
            })}
          </Box>
        </Box>

        <Container
          maxWidth={false}
          sx={{
            px: {
              xs: "12px !important",
              sm: "22px !important",
              md: "30px !important",
            },
            mx: "auto !important",
          }}
        >
          {/* Product Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(1, minmax(0, 1fr))",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(4, minmax(0, 1fr))",
              },
              gap: {
                xs: "16px",
                sm: "20px",
                md: "12px",
              },
              mt: {
                xs: "16px !important",
                sm: "20px !important",
                md: "24px !important",
              },
              width: "100%",
              justifyItems: "center",
            }}
          >
            {filteredProducts.map((product) => (
              <Paper
                key={product.id}
                elevation={0}
                onClick={() => {
                  if (typeof window !== "undefined") {
                    localStorage.setItem(
                      "selectedProduct",
                      JSON.stringify(product)
                    );
                    sessionStorage.setItem(
                      "selectedProduct",
                      JSON.stringify(product)
                    );
                  }
                  router.push("/Product");
                }}
                sx={{
                  width: "100%",
                  maxWidth: {
                    xs: "100%",
                  },
                  height: {
                    xs: "310px",
                    sm: "390px",
                    md: "402px",
                  },
                  minHeight: {
                    xs: "310px",
                    sm: "390px",
                    md: "402px",
                  },
                  opacity: 1,
                  backgroundColor: "#FFFFFF",
                  borderRadius: "24px",
                  padding: {
                    xs: "12px 12px 16px !important",
                    sm: "14px 14px 18px !important",
                    md: "16px 16px 20px !important",
                  },
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  cursor: "pointer",
                  boxShadow: "0px 4px 55px 0px #8C8C8C40",
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    backgroundColor: "#550011",
                  },
                  "&:hover .box-product-title": {
                    color: "#FFFFFF",
                  },
                  "&:hover .box-product-meta": {
                    color: "#FFFFFF",
                  },
                  "&:hover .box-product-btn": {
                    backgroundColor: "#FDF6F0",
                    color: "#550011",
                  },
                }}
              >
                <Box
                  component="img"
                  src={product.image}
                  alt={product.name}
                  sx={{
                    width: {
                      xs: "100%",
                      md: "285px",
                    },
                    maxWidth: "100%",
                    height: {
                      xs: "160px",
                      sm: "175px",
                      md: "187px",
                    },
                    minHeight: {
                      xs: "160px",
                      sm: "175px",
                      md: "187px",
                    },
                    opacity: 1,
                    borderRadius: "24px",
                    objectFit: "cover",
                    display: "block",
                    flexShrink: 0,
                  }}
                />

                {/* Product Name */}
                <Typography
                  className="box-product-title"
                  sx={{
                    width: "100%",
                    textAlign: "center",
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontWeight: "400 !important",
                    fontStyle: "normal !important",
                    fontSize: "22px !important",
                    color: "#000000",
                    transition: "color 0.2s ease",
                    lineHeight: "100% !important",
                    letterSpacing: "0% !important",
                    mt: { xs: "10px !important", md: "28px !important" },
                    mb: "12px !important",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {product.name}
                </Typography>

                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: {
                      xs: "3px",
                      md: "5px",
                    },
                    mt: "2px !important",
                    mb: "auto !important",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  <Typography
                    component="span"
                    className="box-product-meta"
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontWeight: "300 !important",
                      fontStyle: "normal !important",
                      fontSize: "13.5px !important",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
                      textAlign: "center",
                      textTransform: "uppercase",
                      color: "#555555",
                      transition: "color 0.2s ease",
                      flexShrink: 0,
                    }}
                  >
                    ₹{product.price}
                  </Typography>

                  <Typography
                    component="span"
                    className="box-product-meta"
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontWeight: "300 !important",
                      fontStyle: "normal !important",
                      fontSize: "12px !important",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
                      textAlign: "center",
                      textTransform: "uppercase",
                      color: "#555555",
                      transition: "color 0.2s ease",
                      overflow: "hidden",
                      textOverflow: "clip",
                    }}
                  >
                    - PER PACK - MINIMUM 10 CUPS
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  className="box-product-btn"
                  onClick={(event) => {
                    event.stopPropagation();
                    console.log("Added to cart:", product);
                  }}
                  endIcon={<AddIcon />}
                  sx={{
                    width: "90%",
                    maxWidth: "100%",
                    height: {
                      xs: "42px",
                      sm: "45px",
                      md: "48px",
                    },
                    minHeight: {
                      xs: "42px",
                      sm: "45px",
                      md: "48px",
                    },
                    padding: "0px 10px !important",
                    borderRadius: "44px",
                    backgroundColor: "#550011",
                    color: "#FFFFFF",
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontSize: "15px !important",
                    fontWeight: "300 !important",
                    fontStyle: "normal !important",
                    lineHeight: "100% !important",
                    letterSpacing: "0% !important",
                    textTransform: "none",
                    boxShadow: "none",
                    mt: "16px !important",
                    transition: "background-color 0.2s ease, color 0.2s ease",
                    "& .MuiButton-endIcon": {
                      marginLeft: {
                        xs: "8px !important",
                        sm: "12px !important",
                        md: "4px !important",
                      },
                    },
                    "&:hover": {
                      backgroundColor: "#FDF6F0",
                      color: "#550011",
                      boxShadow: "none",
                    },
                  }}
                >
                  Add To Cart
                </Button>
              </Paper>
            ))}
          </Box>

          {/* No Products Found */}
          {filteredProducts.length === 0 && (
            <Typography
              sx={{
                textAlign: "center",
                fontFamily: "Alga, serif",
                fontSize: {
                  xs: "15px",
                  md: "16px",
                },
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