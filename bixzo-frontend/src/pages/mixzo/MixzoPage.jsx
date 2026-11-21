"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  TextField,
  IconButton,
  InputAdornment,
} from "@mui/material";

import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { MixzoHero } from "@/components/Mixzo";

/* -------------------------------------------------------
   BREAKPOINTS USED IN THIS FILE
   xs : 0    - 599px    (mobile)
   sm : 600  - 899px    (large mobile / tablet)
   md : 900  - 1199px   (small laptop)
   lg : 1200 - 1535px   (MacBook / laptop)
   xl : 1536px +        (large screens)

   Only responsiveness was added. Any padding / margin
   added or changed carries !important.
------------------------------------------------------- */

const burgundy = "#650015";

const categories = [
  "Burgers",
  "Sandwiches",
  "Snacks",
  "Wraps & Rolls",
  "Mini Pizzas",
  "Nachos",
  "Pastas",
  "Fresh Juices",
  "Chocolates",
  "Beverages",
  "Fruits",
  "Dry Fruits & Nuts",
  "Donuts",
  "Glass Desserts",

];

const products = [
  {
    id: 1,
    name: "Veg Sandwich",
    category: "Sandwiches",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 2,
    name: "Grilled Cheese Sandwich",
    category: "Sandwiches",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 3,
    name: "Spicy Paneer Sandwich",
    category: "Sandwiches",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 4,
    name: "Margherita Pizza",
    category: "Mini Pizzas",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 5,
    name: "Barbeque Veg Pizza",
    category: "Mini Pizzas",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 6,
    name: "Paneer Tikka Pizza",
    category: "Mini Pizzas",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 7,
    name: "Crispy Sandwich",
    category: "Sandwiches",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 8,
    name: "Paneer Mini Pizza",
    category: "Mini Pizzas",
    price: 789,
    image: "/section2.1.svg",
  },
];
const categoryRows = [
  categories.slice(0, 10),
  categories.slice(10),
];

export default function MixzoPage({ onStartBuilding }) {
  const [activeCategories, setActiveCategories] = useState([
    "Sandwiches",
    "Mini Pizzas",
  ]);

  const [selectedProducts, setSelectedProducts] = useState([
    2, 3, 3,
  ]);

  const [search, setSearch] = useState("");

  const [showMore, setShowMore] = useState({
    Sandwiches: false,
    "Mini Pizzas": false,
  });

  const maxItems = 6;

  const toggleCategory = (category) => {
    setActiveCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    );
  };

  const addProduct = (productId) => {
    if (selectedProducts.length >= maxItems) return;

    setSelectedProducts((previous) => [
      ...previous,
      productId,
    ]);
  };

  const removeProduct = (indexToRemove) => {
    setSelectedProducts((previous) =>
      previous.filter((_, index) => index !== indexToRemove)
    );
  };

  const selectedItems = selectedProducts
    .map((id, index) => {
      const product = products.find((item) => item.id === id);

      return product
        ? { ...product, selectionIndex: index }
        : null;
    })
    .filter(Boolean);

  const isProductSelected = (productId) =>
    selectedProducts.includes(productId);

  const getCategoryProducts = (category) =>
    products.filter(
      (product) =>
        product.category === category &&
        product.name.toLowerCase().includes(search.toLowerCase())
    );

  const handleContinue = () => {
    if (selectedProducts.length !== maxItems) return;

    if (onStartBuilding) {
      onStartBuilding(selectedItems);
    }
  };

  return (
    <>

      <MixzoHero />



      {/* OUTER SECTION: always at least the full screen height,
          and the content area stretches to fill it */}
      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          backgroundImage: "url('/Frame 606.png')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          padding: {
            xs: "18px 12px !important",
            sm: "24px 18px !important",
            md: "30px 0px !important",
          },
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            width: "100%",
            flexGrow: 1,

            padding: {
              // xs: "8px !important",
              sm: "14px !important",
              md: "20px !important",
            },
            margin: "0 auto !important",
          }}
        >





          {/* CATEGORY BUTTONS: 2 per row on mobile, fixed 120px from tablet up */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "center !important",
              alignItems: "center",
              gap: {
                xs: "6px !important",
                sm: "8px !important",
              },
              marginBottom: "18px !important",
            }}
          >
            {categories.map((category) => {
              const active = activeCategories.includes(category);

              return (
                <Button
                  key={category}
                  onClick={() => toggleCategory(category)}
                  sx={{
                    width: {
                      xs: "calc(50% - 3px) !important",
                      sm: "120px !important",
                    },
                    minWidth: {
                      xs: "calc(50% - 3px) !important",
                      sm: "120px !important",
                    },
                    maxWidth: {
                      xs: "calc(50% - 3px) !important",
                      sm: "120px !important",
                    },

                    height: "44px !important",
                    minHeight: "44px !important",
                    maxHeight: "44px !important",

                    flex: {
                      xs: "0 0 calc(50% - 3px) !important",
                      sm: "0 0 120px !important",
                    },
                    padding: {
                      xs: "4px 8px !important",
                      sm: "4px 10px !important",
                    },
                    margin: "0px !important",

                    borderRadius: "44px !important",
                    border: "0.5px solid #FFFFFF !important",

                    backgroundColor: active ? burgundy : "#FFFFFF",
                    backgroundImage: active
                      ? "url('/header.jpg')"
                      : "none",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",

                    color: active ? "#FFFFFF" : "#444444",

                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: { xs: "12px", sm: "13px" },
                    lineHeight: "100%",
                    letterSpacing: "0%",

                    textTransform: "none",
                    whiteSpace: "nowrap",
                    overflow: "hidden",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "4px",

                    "&:hover": {
                      backgroundColor: active ? burgundy : "#FFFFFF",
                      backgroundImage: active
                        ? "url('/header.jpg')"
                        : "none",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      color: active ? "#FFFFFF" : "#444444",
                      border: "0.5px solid #FFFFFF !important",
                    },
                  }}
                >
                  {category}

                  {active && (
                    <CloseIcon
                      sx={{
                        fontSize: "12px",
                        marginLeft: "3px !important",
                        flexShrink: 0,
                      }}
                    />
                  )}
                </Button>
              );
            })}
          </Box>





          {/* MAIN GRID: stacked on mobile / tablet, 2 columns from md up */}
          <Box
            sx={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "minmax(0, 1.4fr) minmax(0, 1fr)",
              },
              gap: {
                xs: "16px !important",
                md: "12px !important",
              },
              alignItems: "start",
            }}
          >


            {/* LEFT PRODUCT PANEL */}
            <Box
              sx={{
                width: "100%",
                minWidth: 0,
                backgroundColor: "#FFFFFF",
                borderRadius: "13px",
                padding: {
                  xs: "14px !important",
                  sm: "18px !important",
                },
                boxSizing: "border-box",
                boxShadow: "0px 5px 25px rgba(60,0,10,0.06)",
              }}
            >
              {/* STEP 01 */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "8px !important",
                  marginBottom: "12px !important",
                }}
              >
                <StepLabel>Step 01</StepLabel>

                <Typography
                  sx={{
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: {
                      xs: "14px",
                      sm: "16px",
                      md: "15px",
                      lg: "18px",
                      xl: "20px",
                    },
                    color: "#292020",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                  }}
                >
                  Choose any 6 items from our MIXZO menu.
                </Typography>
              </Box>




              <TextField
                fullWidth
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your favourites"
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{
                        marginRight: "8px !important",
                        display: "flex",
                        alignItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <SearchIcon
                        sx={{
                          fontSize: "18px !important",
                          color: "#750015 !important",
                          display: "block",
                          flexShrink: 0,
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  marginBottom: "19px !important",

                  "& .MuiOutlinedInput-root": {
                    height: "38px !important",
                    borderRadius: "30px !important",
                    backgroundColor: "#F7F7F7 !important",
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontSize: { xs: "14px", sm: "16px" },
                    color: "#750015",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    padding: "0px 10px !important",

                    "& fieldset": {
                      border: "none !important",
                    },

                    "&:hover fieldset": {
                      border: "none !important",
                    },

                    "&.Mui-focused fieldset": {
                      border: "none !important",
                    },
                  },

                  "& .MuiInputAdornment-root": {
                    margin: "0px 8px 0px 0px !important",
                  },

                  "& input": {
                    padding: "8px 0px !important",
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontSize: { xs: "14px", sm: "16px" },
                    color: "#750015",

                    "&::placeholder": {
                      color: "#750015",
                      opacity: 1,
                    },
                  },
                }}
              />




              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: {
                    xs: "18px !important",
                    sm: "22px !important",
                  },
                }}
              >
                {categories
                  .filter((category) =>
                    activeCategories.includes(category)
                  )
                  .map((category) => {
                    const categoryProducts =
                      getCategoryProducts(category);

                    if (!categoryProducts.length) return null;

                    const expanded = showMore[category];

                    const visibleProducts = expanded
                      ? categoryProducts
                      : categoryProducts.slice(0, 3);

                    return (
                      <Box key={category}>
                        <Typography
                          sx={{
                            fontFamily: "Alga, serif",
                            fontSize: {
                              xs: "16px",
                              sm: "18px",
                              md: "17px",
                              lg: "20px",
                            },
                            fontWeight: 400,
                            fontStyle: "normal",
                            color: "#282020",
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            marginBottom: "9px !important",
                          }}
                        >
                          {category}
                        </Typography>



                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns: {
                              xs: "repeat(2, minmax(0, 1fr))",
                              sm: "repeat(3, minmax(0, 1fr))",
                            },
                            gap: {
                              xs: "6px !important",
                              sm: "8px !important",
                            },
                          }}
                        >
                          {visibleProducts.map((product) => {
                            const selected = isProductSelected(product.id);

                            return (
                              <Box
                                key={product.id}
                                sx={{
                                  width: "100%",
                                  maxWidth: "250px !important",
                                  minWidth: 0,
                                  height: {
                                    xs: "216px !important",
                                    sm: "244px !important",
                                  },
                                  position: "relative",
                                  display: "flex",
                                  flexDirection: "column",
                                  justifyContent: "space-between",
                                  backgroundColor: selected ? "#ECFFF3" : "#F7F7F7",
                                  border: selected
                                    ? "1px solid #9BE7B5"
                                    : "1px solid transparent",
                                  borderRadius: "12px",
                                  padding: {
                                    xs: "10px !important",
                                    sm: "12px !important",
                                  },
                                  boxSizing: "border-box",
                                  overflow: "hidden",
                                }}
                              >
                                <Box
                                  sx={{
                                    width: "100%",
                                    height: {
                                      xs: "125px",
                                      sm: "165px",
                                    },
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  <Box
                                    component="img"
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    sx={{
                                      width: "100%",
                                      height: "100%",
                                      objectFit: "contain",
                                    }}
                                  />
                                </Box>

                                <Box
                                  sx={{
                                    width: "100%",
                                    paddingRight: "25px !important",
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontFamily: "Alga, serif",
                                      fontSize: {
                                        xs: "12px",
                                        sm: "15px",
                                        md: "13px",
                                        lg: "15px",
                                        xl: "16px",
                                      },
                                      fontWeight: 400,
                                      fontStyle: "normal",
                                      color: "#292020",
                                      lineHeight: "100%",
                                      letterSpacing: "0%",
                                      marginBottom: "5px !important",
                                    }}
                                  >
                                    {product.name}
                                  </Typography>

                                  <Typography
                                    sx={{
                                      fontFamily: "Montserrat, sans-serif",
                                      fontSize: {
                                        xs: "12px",
                                        sm: "14px",
                                        md: "12px",
                                        lg: "14px",
                                        xl: "16px",
                                      },
                                      fontWeight: 300,
                                      fontStyle: "normal",
                                      color: "#333333",
                                      lineHeight: "100%",
                                      letterSpacing: "0%",
                                      textTransform: "uppercase",
                                    }}
                                  >
                                    ₹{product.price} / Pack
                                  </Typography>
                                </Box>



                                <IconButton
                                  onClick={() => {
                                    if (selected) {
                                      const index = selectedProducts.indexOf(product.id);

                                      removeProduct(index);
                                    } else {
                                      addProduct(product.id);
                                    }
                                  }}
                                  disabled={
                                    !selected && selectedProducts.length >= maxItems
                                  }
                                  sx={{
                                    position: "absolute",
                                    right: "8px",
                                    bottom: "8px",
                                    width: "24px !important",
                                    height: "24px !important",
                                    padding: "0px !important",
                                    backgroundColor: selected ? "#00A94F" : burgundy,
                                    color: "#FFFFFF",
                                    "&:hover": {
                                      backgroundColor: selected ? "#008D42" : "#85001D",
                                    },
                                    "&.Mui-disabled": {
                                      backgroundColor: "#AAAAAA",
                                      color: "#FFFFFF",
                                    },
                                  }}
                                >
                                  {selected ? (
                                    <CheckIcon
                                      sx={{
                                        fontSize: "18px !important",
                                        color: "#FFFFFF !important",
                                        strokeWidth: 3,
                                      }}
                                    />
                                  ) : (
                                    <AddIcon sx={{ fontSize: "17px" }} />
                                  )}
                                </IconButton>
                              </Box>
                            );
                          })}
                        </Box>



                        {categoryProducts.length > 3 && (
                          <Button
                            fullWidth
                            onClick={() =>
                              setShowMore((previous) => ({
                                ...previous,
                                [category]: !previous[category],
                              }))
                            }
                            sx={{
                              height: "38px !important",
                              minHeight: "38px !important",
                              padding: "3px !important",
                              border: "1px solid #D8AEB5 !important",
                              borderRadius: "30px !important",
                              color: "#750015 !important",
                              fontFamily: "Alga, serif",
                              fontSize: {
                                xs: "14px",
                                sm: "16px",
                                md: "14px",
                                lg: "16px",
                              },
                              fontWeight: 400,
                              fontStyle: "normal",
                              lineHeight: "100%",
                              letterSpacing: "0%",
                              textTransform: "none",
                              marginTop: "12px !important",
                              "&:hover": {
                                backgroundColor: "#FFF5F6",
                                borderColor: "#750015 !important",
                              },
                            }}
                          >
                            {expanded ? "View Less" : "View More"}
                          </Button>
                        )}
                      </Box>
                    );
                  })}
              </Box>

              {activeCategories.every(
                (category) => !getCategoryProducts(category).length
              ) && (
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "13px",
                      color: "#777777",
                      textAlign: "center",
                      padding: "25px !important",
                    }}
                  >
                    No products found. Select a category to explore.
                  </Typography>
                )}
            </Box>

            {/* RIGHT SELECTED BOX PANEL */}

            <Box
              sx={{
                width: "100%",
                minWidth: 0,
                backgroundColor: "#650015",
                borderRadius: "13px",
                padding: {
                  xs: "14px !important",
                  sm: "18px !important",
                },
                boxSizing: "border-box",
                boxShadow: "0px 5px 25px rgba(60,0,10,0.08)",
              }}
            >


              {/* STEP 02 HEADER: wraps onto a second line on narrow screens */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "8px !important",
                  marginBottom: "12px !important",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "8px !important",
                    minWidth: 0,
                  }}
                >
                  <StepLabel>Step 02</StepLabel>

                  <Typography
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: {
                        xs: "14px",
                        sm: "18px",
                        md: "15px",
                        lg: "18px",
                        xl: "20px",
                      },
                      fontWeight: 400,
                      fontStyle: "normal",
                      color: "#FFFFFF",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                    }}
                  >
                    Add 6 favourites to build your box.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    height: "39px !important",
                    minHeight: "39px !important",
                    border: "1px solid rgba(255,255,255,0.5)",
                    borderRadius: "44px !important",
                    padding: "4px 12px !important",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    width: "88px"
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: "11px",
                      fontWeight: 400,
                      color: "#FFFFFF",
                      lineHeight: "100%",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Total {selectedProducts.length}/6
                  </Typography>
                </Box>
              </Box>



              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(2, minmax(0, 1fr))",
                  gap: "8px !important",
                }}
              >
                {Array.from({ length: maxItems }).map(
                  (_, index) => {
                    const product = selectedItems[index];

                    return (
                      <Box
                        key={index}
                        sx={{
                          width: "100%",
                          maxWidth: "244px !important",
                          minWidth: 0,
                          height: {
                            xs: "158px !important",
                            sm: "169px !important",
                          },
                          position: "relative",
                          borderRadius: { xs: "0px", md: "18px !important" },
                          border: "0.5px solid #FF597A !important",
                          backgroundColor: product
                            ? "#F5F5F5"
                            : "#F1F1F10F",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "7px !important",
                          boxSizing: "border-box",
                          overflow: "hidden",
                        }}
                      >
                        {product ? (
                          <>
                            <IconButton
                              onClick={() =>
                                removeProduct(product.selectionIndex)
                              }
                              sx={{
                                position: "absolute",
                                top: { xs: "-2px", md: "7px" },
                                right: "10px",
                                width: "25px !important",
                                height: "25px !important",
                                padding: "0px !important",
                                color: "#555555",
                                zIndex: 1,
                              }}
                            >
                              <CloseIcon
                                sx={{ fontSize: "19px" }}
                              />
                            </IconButton>

                            <Box
                              sx={{
                                width: "100%",
                                height: {
                                  xs: "90px",
                                  sm: "105px",
                                },
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Box
                                component="img"
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                sx={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "contain",
                                }}
                              />
                            </Box>

                            <Box
                              sx={{
                                width: "100%",
                                alignSelf: "flex-start",
                                mt: "5px !important",
                                ml: "10px !important"
                              }}
                            >
                              <Typography
                                sx={{
                                  fontFamily: "Alga, serif",
                                  fontSize: {
                                    xs: "12px",
                                    sm: "15px",
                                    md: "12px",
                                    lg: "15px",
                                    xl: "16px",
                                  },
                                  fontWeight: 400,
                                  fontStyle: "normal",
                                  color: "#333333",
                                  lineHeight: "100%",
                                  letterSpacing: "0%",
                                }}
                              >
                                {product.name}
                              </Typography>

                              <Typography
                                sx={{
                                  fontFamily: "Montserrat, sans-serif",
                                  fontSize: {
                                    xs: "11px",
                                    sm: "13px",
                                    md: "11px",
                                    lg: "13px",
                                    xl: "14px",
                                  },
                                  fontWeight: 300,
                                  fontStyle: "normal",
                                  color: "#555555",
                                  marginTop: "3px !important",
                                  lineHeight: "100%",
                                  letterSpacing: "0%",
                                  textTransform: "uppercase",
                                }}
                              >
                                ₹{product.price} / Pack
                              </Typography>
                            </Box>
                          </>
                        ) : (
                          <Button
                            disabled={
                              selectedProducts.length >= maxItems
                            }
                            onClick={() => {
                              const availableProduct = products.find(
                                (item) => !isProductSelected(item.id)
                              );

                              if (availableProduct) {
                                addProduct(availableProduct.id);
                              }
                            }}
                            startIcon={
                              <AddIcon
                                sx={{ fontSize: "12px" }}
                              />
                            }
                            sx={{
                              minWidth: "55px",
                              height: "23px !important",
                              minHeight: "23px !important",
                              padding: "2px 9px !important",
                              border: "1px solid rgba(255,255,255,0.4)",
                              borderRadius: "20px",
                              color: "#FFFFFF",
                              fontFamily: "Delight, sans-serif",
                              fontSize: "10px",
                              fontWeight: 400,
                              textTransform: "none",
                              "& .MuiButton-startIcon": {
                                marginRight: "2px !important",
                                marginLeft: "0px !important",
                              },
                              "&:hover": {
                                backgroundColor: "rgba(255,255,255,0.1)",
                              },
                              "&.Mui-disabled": {
                                color: "rgba(255,255,255,0.4)",
                                borderColor: "rgba(255,255,255,0.15)",
                              },
                            }}
                          >
                            Add
                          </Button>
                        )}
                      </Box>
                    );
                  }
                )}
              </Box>

              {/* CONTINUE BUTTON */}

              <Button
                fullWidth
                disabled={selectedProducts.length !== maxItems}
                onClick={handleContinue}
                endIcon={
                  <ArrowForwardIcon
                    sx={{ fontSize: "14px !important" }}
                  />
                }
                sx={{
                  width: "100%",
                  height: "34px !important",
                  minHeight: "34px !important",
                  padding: "5px 12px !important",
                  borderRadius: "30px",
                  marginTop: "14px !important",
                  backgroundColor: "#E5B8C0",
                  color: burgundy,
                  fontFamily: "Alga, serif",
                  fontSize: { xs: "13px", lg: "14px" },
                  fontWeight: 400,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#F0CBD1",
                  },
                  "&.Mui-disabled": {
                    backgroundColor: "#B87985",
                    color: "#5A1725",
                  },
                }}
              >
                Continue
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}



function StepLabel({ children }) {
  return (
    <Box
      sx={{
        width: {
          xs: "72px !important",
          sm: "82px !important",
        },
        minWidth: {
          xs: "72px !important",
          sm: "82px !important",
        },
        height: {
          xs: "30px !important",
          sm: "34px !important",
        },
        minHeight: {
          xs: "30px !important",
          sm: "34px !important",
        },
        boxSizing: "border-box",
        backgroundColor: "#650015",
        backgroundImage: "url('/header.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#FFFFFF",
        padding: "5px 10px !important",
        borderRadius: "44px !important",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Typography
        sx={{
          fontFamily: "Delight, sans-serif",
          fontSize: { xs: "10px", sm: "11px" },
          fontWeight: 400,
          lineHeight: "100%",
          color: "#FFFFFF",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}