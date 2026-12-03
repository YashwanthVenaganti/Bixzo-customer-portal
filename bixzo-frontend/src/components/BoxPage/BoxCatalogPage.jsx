"use client";

import React, { useState } from "react";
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
  CircularProgress,
  Alert,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Utensils, Leaf, Drumstick, Egg } from "lucide-react";
import { useRouter } from "next/router";
import BoxHero from "./BoxHero";
import { useProductBoxCatalog, SORT_OPTIONS } from "./useProductBoxCatalog";
import { useCart } from "@/context/CartContext";
import { cartService } from "@/api/cartService";
import { getApiErrorMessage } from "@/api/authService";
import CartStatusSnackbar from "@/components/CartStatusSnackbar";

function DietaryIcon({ label }) {
  const normalized = String(label || "").trim().toLowerCase();
  const iconProps = {
    size: 16,
    strokeWidth: 1.8,
  };

  if (normalized === "all") return <Utensils {...iconProps} />;
  if (normalized === "veg") return <Leaf {...iconProps} />;
  if (normalized === "non-veg" || normalized === "non veg") {
    return <Drumstick {...iconProps} />;
  }
  if (normalized === "egg") return <Egg {...iconProps} />;
  return null;
}

export default function BoxCatalogPage({
  categorySlug,
  heroTitle,
  heroSubtitle,
  heroImage = "/kids.svg",
  heroImageAlt = "BIXZO treats",
  fallbackLabel = "CURATED BOX",
}) {
  const router = useRouter();
  const { addToCart } = useCart();

  const [addingProductId, setAddingProductId] = useState(null);
  const [cartPopup, setCartPopup] = useState({
    open: false,
    type: "success",
    message: "",
    requiresLogin: false,
  });

  const handleClosePopup = (_, reason) => {
    if (reason === "clickaway") return;
    setCartPopup((prev) => ({ ...prev, open: false }));
  };

  const handleAddToCart = async (event, product) => {
    event.stopPropagation();
    if (addingProductId === product.id) return;

    try {
      setAddingProductId(product.id);

      await cartService.addCartItem({
        item_type: product.item_type || "PRODUCT_BOX",
        reference_id: product.id,
        quantity: 1,
      });

      addToCart(product, 1);

      setCartPopup({
        open: true,
        type: "success",
        message: "ADDED to cart",
        requiresLogin: false,
      });
    } catch (err) {
      setCartPopup({
        open: true,
        type: "error",
        message: getApiErrorMessage(err, "Failed to add item to cart."),
        requiresLogin: err?.response?.status === 401,
      });
    } finally {
      setAddingProductId(null);
    }
  };

  const {
    search,
    setSearch,
    sortBy,
    setSortBy,
    currentSortLabel,
    level2Options,
    activeLevel2,
    handleSelectLevel2,
    level3Options,
    activeLevel3,
    handleToggleLevel3,
    filteredProducts,
    loading,
    loadingMore,
    errorMsg,
    isScrolled,
    heroRef,
    loadMoreRef,
    retryLoad,
  } = useProductBoxCatalog(categorySlug);

  return (
    <>
      <Box ref={heroRef}>
        <BoxHero
          title={heroTitle}
          subtitle={heroSubtitle}
          frontImage={heroImage}
          frontImageAlt={heroImageAlt}
        />
      </Box>

      <Box
        sx={{
          width: "100%",
          backgroundColor: "#FDF6F0",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          pt: "24px !important",
          pb: {
            xs: "36px !important",
            sm: "44px !important",
            md: "56px !important",
          },
        }}
      >
        <Box
          sx={{
            position: isScrolled ? "sticky" : "relative",
            top: isScrolled
              ? {
                xs: "58px !important",
                sm: "62px !important",
                md: "70px !important",
              }
              : "auto !important",
            zIndex: 20,
            width: "calc(100% - 8px) !important",
            backgroundColor: "#FDF6F0",
            pt: "8px !important",
            pb: "12px !important",
            ml: "4px !important",
            mr: "4px !important",
            px: "0px !important",
            boxSizing: "border-box",
          }}
        >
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
              mt: "3px !important",
            }}
          >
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
              {level2Options.map((option) => {
                const active = activeLevel2.key === option.key;

                return (
                  <Button
                    key={option.key}
                    onClick={() => handleSelectLevel2(option.key)}
                    sx={{
                      width: {
                        xs: "calc(50% - 4px)",
                        sm: "auto",
                        md: "auto",
                      },
                      minWidth: {
                        xs: "0 !important",
                        sm: option.key === "ALL" ? "84px" : "104px",
                        md: option.key === "ALL" ? "80px" : "98px",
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
                    <DietaryIcon label={option.label} />

                    <Box component="span" sx={{ lineHeight: 1 }}>
                      {option.label}
                    </Box>
                  </Button>
                );
              })}
            </Box>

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
                  renderValue={() => (
                    <Box
                      sx={{
                        width: "100%",
                        textAlign: "left",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {currentSortLabel}
                    </Box>
                  )}
                  sx={{
                    width: {
                      xs: "136px",
                      sm: "152px",
                      md: "170px",
                    },
                    minWidth: {
                      xs: "136px",
                      sm: "152px",
                      md: "170px",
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

                    "&&:hover": {
                      backgroundColor: "#4F1524 !important",
                    },

                    "&&:hover .MuiOutlinedInput-notchedOutline": {
                      border: "0.5px solid #FFFFFF !important",
                    },

                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      border: "0.5px solid #FFFFFF !important",
                    },

                    "&& .MuiSelect-select": {
                      display: "flex !important",
                      alignItems: "center !important",
                      justifyContent: "flex-start !important",
                      textAlign: "left !important",
                      paddingLeft: "16px !important",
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
                    slotProps: {
                      paper: {
                        sx: {
                          mt: "6px",
                          borderRadius: "16px",
                          backgroundColor: "#FFFFFF !important",
                          backgroundImage: "none !important",
                          border: "1px solid rgba(79, 21, 36, 0.16)",
                          boxShadow: "0px 10px 26px rgba(79, 21, 36, 0.18)",
                          minWidth: {
                            xs: "136px",
                            sm: "152px",
                            md: "170px",
                          },
                          "& .MuiList-root": {
                            padding: "4px !important",
                            display: "flex",
                            flexDirection: "column",
                            gap: "1px",
                          },
                        },
                      },
                    },
                  }}
                >
                  {SORT_OPTIONS.map((option) => (
                    <MenuItem
                      key={option.value}
                      value={option.value}
                      sx={{
                        display: "flex !important",
                        alignItems: "center !important",
                        justifyContent: "flex-start !important",
                        textAlign: "left !important",
                        width: "calc(100% - 10px) !important",
                        marginLeft: "10px !important",
                        minHeight: "30px !important",
                        px: "12px !important",
                        py: "4px !important",
                        lineHeight: "1.2 !important",
                        borderRadius: "9px",
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "13px",
                          sm: "14px",
                          md: "15px",
                        },
                        color: "#292020 !important",
                        backgroundColor: "transparent !important",
                        transition: "all 0.2s ease",

                        "&&:hover": {
                          backgroundColor: "#4F1524 !important",
                          color: "#FFFFFF !important",
                        },

                        "&&.Mui-focusVisible": {
                          backgroundColor: "#4F1524 !important",
                          color: "#FFFFFF !important",
                        },

                        "&&.Mui-selected": {
                          backgroundColor: "#4F1524 !important",
                          color: "#FFFFFF !important",
                        },

                        "&&.Mui-selected:hover": {
                          backgroundColor: "#650015 !important",
                          color: "#FFFFFF !important",
                        },
                      }}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Box>

          {level3Options.length > 0 && (
            <Box
              sx={{
                width: "100% !important",
                height: {
                  xs: "60px",
                  sm: "64px",
                  md: "50px",
                },
                minHeight: {
                  xs: "60px",
                  sm: "64px",
                  md: "50px",
                },
                mt: "3px !important",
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
              {level3Options.map((subSub) => {
                const active = activeLevel3?.key === subSub.key;

                return (
                  <Chip
                    key={subSub.key}
                    onClick={() => handleToggleLevel3(subSub.key)}
                    label={subSub.label}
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
          )}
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
          {errorMsg && (
            <Alert
              severity="error"
              action={
                <Button color="inherit" size="small" onClick={retryLoad}>
                  Retry
                </Button>
              }
              sx={{ mt: "20px !important" }}
            >
              {errorMsg}
            </Alert>
          )}

          {loading && filteredProducts.length === 0 ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                py: "64px !important",
              }}
            >
              <CircularProgress sx={{ color: "#550011" }} />
            </Box>
          ) : (
            <>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(1, minmax(0, 1fr))",
                    sm: "repeat(2, minmax(0, 1fr))",
                    md: "repeat(5, minmax(0, 1fr))",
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
                        const selected = {
                          ...product,
                          source: "box",
                          categorySlug,
                        };
                        localStorage.setItem(
                          "selectedProduct",
                          JSON.stringify(selected)
                        );
                        sessionStorage.setItem(
                          "selectedProduct",
                          JSON.stringify(selected)
                        );
                      }
                      router.push(
                        `/Product/${encodeURIComponent(
                          product.id
                        )}?source=box&category=${encodeURIComponent(
                          categorySlug
                        )}`
                      );
                    }}
                    sx={{
                      width: "100%",
                      maxWidth: {
                        xs: "100%",
                      },
                      height: {
                        xs: "295px",
                        sm: "340px",
                        md: "330px",
                      },
                      minHeight: {
                        xs: "295px",
                        sm: "340px",
                        md: "330px",
                      },
                      opacity: 1,
                      backgroundColor: "#FFFFFF",
                      borderRadius: "24px",
                      padding: {
                        xs: "12px 12px 14px !important",
                        sm: "14px 14px 16px !important",
                        md: "14px 14px 16px !important",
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
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = heroImage;
                      }}
                      sx={{
                        width: {
                          xs: "100%",
                          md: "285px",
                        },
                        maxWidth: "100%",
                        height: {
                          xs: "145px",
                          sm: "155px",
                          md: "150px",
                        },
                        minHeight: {
                          xs: "145px",
                          sm: "155px",
                          md: "150px",
                        },
                        opacity: 1,
                        borderRadius: "24px",
                        objectFit: "cover",
                        display: "block",
                        flexShrink: 0,
                      }}
                    />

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
                        mt: { xs: "10px !important", md: "14px !important" },
                        mb: "8px !important",

                        whiteSpace: "normal",
                        overflow: "visible",
                        textOverflow: "unset",
                        overflowWrap: "break-word",
                        wordBreak: "normal",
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
                          fontSize: "15px !important",
                          lineHeight: "100% !important",
                          letterSpacing: "0% !important",
                          textAlign: "center",
                          textTransform: "uppercase",
                          color: "#000000",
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
                          fontSize: "15px !important",
                          lineHeight: "100% !important",
                          letterSpacing: "0% !important",
                          textAlign: "center",
                          textTransform: "uppercase",
                          color: "#000000",
                          transition: "color 0.2s ease",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        -{" "}
                        {product.subcategory ||
                          product.shortDescription ||
                          fallbackLabel}
                      </Typography>
                    </Box>

                    <Button
                      fullWidth
                      className="box-product-btn"
                      disabled={addingProductId === product.id}
                      onClick={(event) => handleAddToCart(event, product)}
                      endIcon={
                        addingProductId === product.id ? null : <AddIcon />
                      }
                      sx={{
                        width: "90%",
                        maxWidth: "100%",
                        height: {
                          xs: "40px",
                          sm: "42px",
                          md: "42px",
                        },
                        minHeight: {
                          xs: "40px",
                          sm: "42px",
                          md: "42px",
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
                        mt: "12px !important",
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
                      {addingProductId === product.id ? (
                        <CircularProgress size={18} sx={{ color: "inherit" }} />
                      ) : (
                        "Add To Cart"
                      )}
                    </Button>
                  </Paper>
                ))}
              </Box>

              <Box
                ref={loadMoreRef}
                sx={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  py: loadingMore ? "24px !important" : "8px !important",
                }}
              >
                {loadingMore && (
                  <CircularProgress size={28} sx={{ color: "#550011" }} />
                )}
              </Box>

              {!loading && !errorMsg && filteredProducts.length === 0 && (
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
            </>
          )}
        </Container>
      </Box>

      <CartStatusSnackbar
        popup={cartPopup}
        onClose={handleClosePopup}
        fallbackRedirect="/boxes"
      />
    </>
  );
}
