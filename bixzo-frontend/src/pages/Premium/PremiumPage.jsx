"use client";

import React, { useState, useMemo } from "react";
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

export default function PremiumPage() {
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

  return (
    <>
      {/* Scrolls naturally out of view */}
      <BoxHero
        title={"Little\nSmiles."}
        subtitle="Fun favourites curated for little ones."
        frontImage="/kids.svg"
        frontImageAlt="Kids enjoying BIXZO treats"
      />

      {/* Note: Do NOT set overflow: "hidden" here so position: "sticky" works */}
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#FDF6F0",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          pt: {
            xs: "16px !important",
            sm: "22px !important",
            md: "28px !important",
          },
          pb: {
            xs: "36px !important",
            sm: "44px !important",
            md: "56px !important",
          },
          overflowX: "clip",
        }}
      >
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
          {/* STICKY SEARCH + FILTER + CATEGORY BAR */}
          <Box
            sx={{
              position: "sticky",
              top: {
                xs: "64px",
                md: "80px",
              },
              zIndex: 20,
              backgroundColor: "#FDF6F0",
              pt: "10px !important",
              pb: "12px !important",
              mx: {
                xs: "-12px !important",
                sm: "-22px !important",
                md: "-30px !important",
              },
              px: {
                xs: "12px !important",
                sm: "22px !important",
                md: "30px !important",
              },
            }}
          >
            {/* Search Input */}
            <Paper
              elevation={0}
              sx={{
                width: "100% !important",
                height: {
                  xs: "50px !important",
                  sm: "55px !important",
                  md: "60px !important",
                },
                display: "flex !important",
                alignItems: "center !important",
                backgroundColor: "#FFFFFF !important",
                border: "0.5px solid #4F1524 !important",
                borderRadius: "24px !important",
                px: {
                  xs: "10px !important",
                  sm: "12px !important",
                  md: "14px !important",
                },
                mb: "12px !important",
                boxShadow: "0px 4px 35px 0px #D4D4D440 !important",
                boxSizing: "border-box",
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

            {/* Dietary & Sort Filter Bar */}
            <Box
              sx={{
                width: "100% !important",
                minHeight: {
                  xs: "auto",
                  md: "80px",
                },
                backgroundColor: "#4F1524 !important",
                borderRadius: "24px !important",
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
                  sm: "14px !important",
                  md: "14px !important",
                },
                py: {
                  xs: "12px !important",
                  sm: "12px !important",
                  md: "8px !important",
                },
                gap: {
                  xs: "12px",
                  md: "8px",
                },
                boxShadow: "0px 4px 25px 0px #E0E0E040",
                boxSizing: "border-box",
              }}
            >
              {/* Veg / Non-Veg Filters */}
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
                    md: "8px",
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
                          sm: "120px",
                          md: "120px",
                        },
                        minWidth: {
                          xs: "0 !important",
                          sm: "120px",
                          md: "120px",
                        },
                        height: {
                          xs: "38px",
                          sm: "42px",
                          md: "42px",
                        },
                        padding: {
                          xs: "0px 8px !important",
                          sm: "0px 17px !important",
                          md: "0px 17px !important",
                        },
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
                      }}
                    >
                      {type}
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
                        md: "42px",
                      },
                      color: "#FFFFFF !important",
                      borderRadius: "44px !important",
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontWeight: "400 !important",
                      fontSize: {
                        xs: "13px",
                        sm: "15px",
                        md: "16px",
                      },
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      boxSizing: "border-box",

                      "& .MuiOutlinedInput-notchedOutline": {
                        border: "0.5px solid #FFFFFF !important",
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
                        paddingLeft: "26px !important",
                        paddingRight: "26px !important",
                        paddingTop: "0px !important",
                        paddingBottom: "0px !important",
                        width: "100% !important",
                        boxSizing: "border-box !important",
                      },

                      "& .MuiSelect-icon": {
                        color: "#FFFFFF !important",
                        fontSize: "20px !important",
                        right: "8px !important",
                        top: "calc(50% - 10px) !important",
                      },
                    }}
                    MenuProps={{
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
                          minWidth: {
                            xs: "112px",
                            sm: "120px",
                            md: "140px",
                          },
                          "& .MuiList-root": {
                            padding: "4px !important",
                          },
                          "& .MuiMenuItem-root": {
                            display: "flex !important",
                            alignItems: "center !important",
                            justifyContent: "center !important",
                            textAlign: "center !important",
                            width: "100% !important",
                            px: "12px !important",
                            py: "8px !important",
                            borderRadius: "12px",
                            fontFamily:
                              "'Cormorant Garamond', serif !important",
                            fontSize: {
                              xs: "13px",
                              sm: "15px",
                              md: "16px",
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

            {/* Category Pill Strip */}
            <Box
              sx={{
                width: {
                  xs: "96%",
                  sm: "95%",
                  md: "94%",
                },
                height: {
                  xs: "60px",
                  sm: "64px",
                  md: "66px",
                },
                minHeight: {
                  xs: "60px",
                  sm: "64px",
                  md: "66px",
                },
                backgroundColor: "#FFFFFF",
                borderRadius: "0px 0px 30px 30px",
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
                mx: "auto !important",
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
                        md: "52px",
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
                        md: "18px !important",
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