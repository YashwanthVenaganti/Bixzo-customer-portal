"use client";

import React, { useRef, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  IconButton,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { MixzoHero } from "@/components/Mixzo";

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
  // Sandwiches (6 items)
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
    name: "Crispy Sandwich",
    category: "Sandwiches",
    price: 699,
    image: "/section2.1.svg",
  },
  {
    id: 5,
    name: "Corn & Spinach Sandwich",
    category: "Sandwiches",
    price: 749,
    image: "/section2.1.svg",
  },
  {
    id: 6,
    name: "Club Veg Sandwich",
    category: "Sandwiches",
    price: 829,
    image: "/section2.1.svg",
  },

  // Mini Pizzas (6 items)
  {
    id: 7,
    name: "Margherita Pizza",
    category: "Mini Pizzas",
    price: 789,
    image: "/section2.1.svg",
  },
  {
    id: 8,
    name: "Barbeque Veg Pizza",
    category: "Mini Pizzas",
    price: 849,
    image: "/section2.1.svg",
  },
  {
    id: 9,
    name: "Paneer Tikka Pizza",
    category: "Mini Pizzas",
    price: 899,
    image: "/section2.1.svg",
  },
  {
    id: 10,
    name: "Paneer Mini Pizza",
    category: "Mini Pizzas",
    price: 849,
    image: "/section2.1.svg",
  },
  {
    id: 11,
    name: "Farmhouse Mini Pizza",
    category: "Mini Pizzas",
    price: 879,
    image: "/section2.1.svg",
  },
  {
    id: 12,
    name: "Cheese Burst Mini Pizza",
    category: "Mini Pizzas",
    price: 919,
    image: "/section2.1.svg",
  },

  // Burgers (5 items)
  {
    id: 13,
    name: "Classic Veg Burger",
    category: "Burgers",
    price: 599,
    image: "/section2.1.svg",
  },
  {
    id: 14,
    name: "Cheese Burger",
    category: "Burgers",
    price: 699,
    image: "/section2.1.svg",
  },
  {
    id: 15,
    name: "Paneer Burger",
    category: "Burgers",
    price: 749,
    image: "/section2.1.svg",
  },
  {
    id: 16,
    name: "Crispy Aloo Tikki Burger",
    category: "Burgers",
    price: 549,
    image: "/section2.1.svg",
  },
  {
    id: 17,
    name: "Peri Peri Veg Burger",
    category: "Burgers",
    price: 679,
    image: "/section2.1.svg",
  },

  // Wraps & Rolls (5 items)
  {
    id: 18,
    name: "Mexican Veg Wrap",
    category: "Wraps & Rolls",
    price: 649,
    image: "/section2.1.svg",
  },
  {
    id: 19,
    name: "Paneer Tikka Wrap",
    category: "Wraps & Rolls",
    price: 749,
    image: "/section2.1.svg",
  },
  {
    id: 20,
    name: "Crispy Falafel Roll",
    category: "Wraps & Rolls",
    price: 699,
    image: "/section2.1.svg",
  },
  {
    id: 21,
    name: "Cheesy Corn Roll",
    category: "Wraps & Rolls",
    price: 629,
    image: "/section2.1.svg",
  },
  {
    id: 22,
    name: "Schezwan Veg Wrap",
    category: "Wraps & Rolls",
    price: 679,
    image: "/section2.1.svg",
  },

  // Snacks (5 items)
  {
    id: 23,
    name: "Crispy Corn Nuggets",
    category: "Snacks",
    price: 499,
    image: "/section2.1.svg",
  },
  {
    id: 24,
    name: "Peri Peri French Fries",
    category: "Snacks",
    price: 399,
    image: "/section2.1.svg",
  },
  {
    id: 25,
    name: "Cheese Garlic Bread",
    category: "Snacks",
    price: 549,
    image: "/section2.1.svg",
  },
  {
    id: 26,
    name: "Jalapeno Cheese Poppers",
    category: "Snacks",
    price: 579,
    image: "/section2.1.svg",
  },
  {
    id: 27,
    name: "Loaded Potato Wedges",
    category: "Snacks",
    price: 469,
    image: "/section2.1.svg",
  },
];

export default function MixzoPage({ onStartBuilding }) {
  const [activeCategories, setActiveCategories] = useState([
    "Sandwiches",
    "Mini Pizzas",
  ]);

  const [selectedProducts, setSelectedProducts] = useState([2, 3, 3]);

  const [search, setSearch] = useState("");

  const [showMore, setShowMore] = useState({});

  const [flyingItems, setFlyingItems] = useState([]);
  const [landingSlotIndex, setLandingSlotIndex] = useState(null);

  const productImgRefs = useRef({});
  const slotRefs = useRef([]);

  const maxItems = 6;

  const toggleCategory = (category) => {
    setActiveCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    );
  };

  const triggerFlyAnimation = (productId, targetSlotIndex) => {
    const product = products.find((item) => item.id === productId);
    const sourceEl = productImgRefs.current[productId];
    const targetEl = slotRefs.current[targetSlotIndex];

    if (!product || !sourceEl || !targetEl) return;

    const sourceRect = sourceEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;

    const flyId = `${productId}-${Date.now()}-${Math.random()}`;

    setFlyingItems((prev) => [
      ...prev,
      {
        id: flyId,
        image: product.image,
        name: product.name,
        startX,
        startY,
        deltaX: endX - startX,
        deltaY: endY - startY,
        width: Math.min(sourceRect.width, 130),
        height: Math.min(sourceRect.height, 130),
        active: false,
      },
    ]);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlyingItems((prev) =>
          prev.map((item) =>
            item.id === flyId ? { ...item, active: true } : item
          )
        );
      });
    });

    setTimeout(() => {
      setLandingSlotIndex(targetSlotIndex);
      setTimeout(() => {
        setLandingSlotIndex((current) =>
          current === targetSlotIndex ? null : current
        );
      }, 350);
    }, 520);

    setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== flyId));
    }, 680);
  };

  const addProduct = (productId) => {
    if (selectedProducts.length >= maxItems) return;

    const targetSlotIndex = selectedProducts.length;
    triggerFlyAnimation(productId, targetSlotIndex);

    setSelectedProducts((previous) => [...previous, productId]);
  };

  const removeProduct = (indexToRemove) => {
    setSelectedProducts((previous) =>
      previous.filter((_, index) => index !== indexToRemove)
    );
  };

  const selectedItems = selectedProducts
    .map((id, index) => {
      const product = products.find((item) => item.id === id);

      return product ? { ...product, selectionIndex: index } : null;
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

      {/* FLYING PRODUCT OVERLAY LAYER */}
      {flyingItems.map((fly) => (
        <Box
          key={fly.id}
          sx={{
            position: "fixed",
            left: `${fly.startX}px`,
            top: `${fly.startY}px`,
            width: `${fly.width}px`,
            height: `${fly.height}px`,
            zIndex: 9999,
            pointerEvents: "none",
            borderRadius: "16px",
            backgroundColor: "#FFFFFF",
            boxShadow: "0px 14px 32px rgba(101, 0, 21, 0.32)",
            border: "1.5px solid #FF597A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "8px",
            boxSizing: "border-box",
            transform: fly.active
              ? `translate(calc(-50% + ${fly.deltaX}px), calc(-50% + ${fly.deltaY}px)) scale(0.42) rotate(8deg)`
              : "translate(-50%, -50%) scale(1.08) rotate(0deg)",
            opacity: fly.active ? 0.15 : 1,
            transition:
              "transform 0.62s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.62s ease-in",
          }}
        >
          <Box
            component="img"
            src={fly.image}
            alt={fly.name}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </Box>
      ))}

      {/* OUTER SECTION */}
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
          overflow: "clip",
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            width: "100%",
            flexGrow: 1,
            padding: {
              sm: "14px !important",
              md: "20px !important",
            },
            margin: "0 auto !important",
          }}
        >
          {/* CATEGORY BUTTONS */}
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
                  aria-pressed={active}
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
                    border: active
                      ? "0.5px solid #4F1524 !important"
                      : "0.5px solid #FFFFFF !important",
                    backgroundColor: active ? "#4F1524 !important" : "#FFFFFF",
                    backgroundImage: "none !important",
                    color: active ? "#FFFFFF !important" : "#444444",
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
                    transition: "all 0.25s ease",

                    "&:hover, &:active, &.Mui-selected, &[aria-pressed='true']":
                    {
                      backgroundColor: "#4F1524 !important",
                      backgroundImage: "none !important",
                      color: "#FFFFFF !important",
                      border: "0.5px solid #4F1524 !important",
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
                        color: "#FFFFFF",
                      }}
                    />
                  )}
                </Button>
              );
            })}
          </Box>

          {/* MAIN GRID */}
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
                <StepLabel bgColor="#4F1524">STEP 1</StepLabel>

                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontWeight: "400 !important",
                    fontStyle: "normal !important",
                    fontSize: "16px !important",
                    color: "#292020",
                    lineHeight: "100% !important",
                    letterSpacing: "0% !important",
                  }}
                >
                  Choose any 6 items from our MIXZO menu.
                </Typography>
              </Box>

              {/* SEARCH BAR */}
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
                    fontSize: { xs: "13px", sm: "14px" },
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
                    fontSize: { xs: "13px", sm: "14px" },
                    color: "#750015",

                    "&::placeholder": {
                      color: "#750015",
                      opacity: 1,
                    },
                  },
                }}
              />

              {/* CATEGORY PRODUCT LISTS */}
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
                  .filter((category) => activeCategories.includes(category))
                  .map((category) => {
                    const categoryProducts = getCategoryProducts(category);

                    if (!categoryProducts.length) return null;

                    const expanded = Boolean(showMore[category]);

                    const visibleProducts = expanded
                      ? categoryProducts
                      : categoryProducts.slice(0, 4);

                    return (
                      <Box key={category}>
                        <Typography
                          sx={{
                            fontFamily: "'Cormorant Garamond', serif !important",
                            fontWeight: "400 !important",
                            fontStyle: "normal !important",
                            fontSize: "16px !important",
                            color: "#282020",
                            lineHeight: "100% !important",
                            letterSpacing: "0% !important",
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
                              md: "repeat(4, minmax(0, 1fr))",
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
                                onClick={() => {
                                  if (selected) {
                                    const index = selectedProducts.indexOf(product.id);
                                    removeProduct(index);
                                  } else {
                                    addProduct(product.id);
                                  }
                                }}
                                sx={{
                                  width: "100%",
                                  minWidth: 0,
                                  height: {
                                    xs: "180px !important",
                                    sm: "192px !important",
                                    md: "200px !important",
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
                                    xs: "8px !important",
                                    sm: "10px !important",
                                  },
                                  boxSizing: "border-box",
                                  overflow: "hidden",
                                  cursor:
                                    !selected && selectedProducts.length >= maxItems
                                      ? "not-allowed"
                                      : "pointer",
                                  transition:
                                    "transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease",
                                  "&:hover": {
                                    transform: "translateY(-3px)",
                                  },
                                }}
                              >
                                <Box
                                  ref={(el) => {
                                    productImgRefs.current[product.id] = el;
                                  }}
                                  sx={{
                                    width: "100%",
                                    height: {
                                      xs: "95px",
                                      sm: "108px",
                                      md: "115px",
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
                                    paddingRight: "26px !important",
                                    boxSizing: "border-box",
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontFamily: "'Cormorant Garamond', serif !important",
                                      fontWeight: "400 !important",
                                      fontStyle: "normal !important",
                                      fontSize: { xs: "13px !important", md: "13.5px !important" },
                                      color: "#292020",
                                      lineHeight: "110% !important",
                                      letterSpacing: "0% !important",
                                      marginBottom: "4px !important",
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                    }}
                                  >
                                    {product.name}
                                  </Typography>

                                  <Typography
                                    sx={{
                                      fontFamily: "'Source Serif 4', serif !important",
                                      fontSize: { xs: "11px !important", md: "11.5px !important" },
                                      fontWeight: "300 !important",
                                      fontStyle: "normal !important",
                                      color: "#333333",
                                      lineHeight: "100% !important",
                                      letterSpacing: "0% !important",
                                      textTransform: "uppercase",
                                    }}
                                  >
                                    ₹{product.price} / Pack
                                  </Typography>
                                </Box>

                                <IconButton
                                  onClick={(e) => {
                                    e.stopPropagation();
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
                                    width: "22px !important",
                                    height: "22px !important",
                                    padding: "0px !important",
                                    backgroundColor: selected ? "#00A94F" : burgundy,
                                    color: "#FFFFFF",
                                    transition:
                                      "transform 0.2s ease, background-color 0.2s ease",
                                    "&:hover": {
                                      backgroundColor: selected ? "#008D42" : "#85001D",
                                      transform: "scale(1.1)",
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
                                        fontSize: "15px !important",
                                        color: "#FFFFFF !important",
                                        strokeWidth: 3,
                                      }}
                                    />
                                  ) : (
                                    <AddIcon sx={{ fontSize: "15px" }} />
                                  )}
                                </IconButton>
                              </Box>
                            );
                          })}
                        </Box>

                        {categoryProducts.length > 4 && (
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

            {/* RIGHT SELECTED BOX PANEL - STICKY WITH SCROLL */}
            <Box
              sx={{
                position: {
                  xs: "static",
                  md: "sticky",
                },
                top: {
                  md: "96px",
                },
                alignSelf: "start",
                width: "100%",
                minWidth: 0,
                backgroundColor: "#4F1524",
                borderRadius: "13px",
                padding: {
                  xs: "14px !important",
                  sm: "18px !important",
                },
                boxSizing: "border-box",
                boxShadow: "0px 5px 25px rgba(60,0,10,0.08)",
                zIndex: 10,
              }}
            >
              {/* STEP 02 HEADER */}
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
                  <StepLabel bgColor="#FBF4EE" textColor="#000000">
                    Step 02
                  </StepLabel>

                  <Typography
                    sx={{
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontWeight: "300 !important",
                      fontStyle: "normal !important",
                      fontSize: "16px !important",
                      color: "#FFFFFF",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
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
                    width: "88px",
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

              {/* 6 BOX SLOTS */}
              <Box
                sx={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "10px !important",
                  boxSizing: "border-box",
                }}
              >
                {Array.from({ length: maxItems }).map((_, index) => {
                  const product = selectedItems[index];
                  const isLanding = landingSlotIndex === index;

                  return (
                    <Box
                      key={index}
                      ref={(el) => {
                        slotRefs.current[index] = el;
                      }}
                      sx={{
                        width: "100%",
                        minWidth: 0,
                        height: {
                          xs: "158px !important",
                          sm: "169px !important",
                        },
                        position: "relative",
                        borderRadius: { xs: "12px", md: "18px !important" },
                        border: isLanding
                          ? "1.5px solid #9BE7B5 !important"
                          : "0.5px solid #FF597A !important",
                        backgroundColor: product ? "#F5F5F5" : "#F1F1F10F",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "8px !important",
                        boxSizing: "border-box",
                        overflow: "hidden",
                        transform: isLanding ? "scale(1.04)" : "scale(1)",
                        transition:
                          "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.25s ease, border-color 0.25s ease",
                      }}
                    >
                      {product ? (
                        <Box
                          sx={{
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "space-between",
                            animation: "slotPopIn 0.35s ease-out",
                            "@keyframes slotPopIn": {
                              "0%": {
                                opacity: 0.3,
                                transform: "scale(0.85)",
                              },
                              "100%": {
                                opacity: 1,
                                transform: "scale(1)",
                              },
                            },
                          }}
                        >
                          <IconButton
                            onClick={() => removeProduct(product.selectionIndex)}
                            sx={{
                              position: "absolute",
                              top: "6px",
                              right: "6px",
                              width: "24px !important",
                              height: "24px !important",
                              padding: "0px !important",
                              color: "#555555",
                              zIndex: 1,
                            }}
                          >
                            <CloseIcon sx={{ fontSize: "18px" }} />
                          </IconButton>

                          <Box
                            sx={{
                              width: "100%",
                              height: {
                                xs: "90px",
                                sm: "102px",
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
                              px: "4px !important",
                              boxSizing: "border-box",
                            }}
                          >
                            <Typography
                              sx={{
                                fontFamily: "'Cormorant Garamond', serif !important",
                                fontWeight: "400 !important",
                                fontStyle: "normal !important",
                                fontSize: "13.5px !important",
                                color: "#333333",
                                lineHeight: "110% !important",
                                letterSpacing: "0% !important",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {product.name}
                            </Typography>

                            <Typography
                              sx={{
                                fontFamily: "'Source Serif 4', serif !important",
                                fontSize: "12px !important",
                                fontWeight: "300 !important",
                                fontStyle: "normal !important",
                                color: "#555555",
                                marginTop: "3px !important",
                                lineHeight: "100% !important",
                                letterSpacing: "0% !important",
                                textTransform: "uppercase",
                              }}
                            >
                              ₹{product.price} / Pack
                            </Typography>
                          </Box>
                        </Box>
                      ) : (
                        <Button
                          disabled={selectedProducts.length >= maxItems}
                          onClick={() => {
                            const availableProduct = products.find(
                              (item) => !isProductSelected(item.id)
                            );

                            if (availableProduct) {
                              addProduct(availableProduct.id);
                            }
                          }}
                          startIcon={<AddIcon sx={{ fontSize: "12px" }} />}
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
                })}
              </Box>

              {/* CONTINUE BUTTON */}
              <Button
                fullWidth
                disabled={selectedProducts.length !== maxItems}
                onClick={handleContinue}
                endIcon={<ArrowForwardIcon sx={{ fontSize: "14px !important" }} />}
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

function StepLabel({ children, bgColor, textColor = "#FFFFFF" }) {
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
        backgroundColor: bgColor,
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
          color: textColor,
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}