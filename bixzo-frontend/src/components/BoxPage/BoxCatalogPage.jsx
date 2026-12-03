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
  Collapse,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import TuneIcon from "@mui/icons-material/Tune";
import CloseIcon from "@mui/icons-material/Close";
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
    size: 15,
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
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);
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

  const hasActiveFilters =
    Boolean(search?.trim()) ||
    activeLevel2?.key !== "ALL" ||
    Boolean(activeLevel3);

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
          pt: {
            xs: "14px !important",
            md: "24px !important",
          },
          pb: {
            xs: "36px !important",
            sm: "44px !important",
            md: "56px !important",
          },
          paddingLeft: {
            xs: "10px !important",
            sm: "24px !important",
            md: "32px !important",
          },
          paddingRight: {
            xs: "10px !important",
            sm: "24px !important",
            md: "32px !important",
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
            pt: { xs: "4px !important", md: "8px !important" },
            pb: { xs: "8px !important", md: "12px !important" },
            ml: "4px !important",
            mr: "4px !important",
            px: "0px !important",
            boxSizing: "border-box",

          }}
        >
          {/* Mobile Compact Toggle Bar (Hidden on md+ desktop) */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
              px: "4px !important",
              mb: mobileControlsOpen ? "6px !important" : "0px !important",
            }}
          >
            <Button
              onClick={() => setMobileControlsOpen((prev) => !prev)}
              startIcon={
                mobileControlsOpen ? (
                  <CloseIcon sx={{ fontSize: "16px !important" }} />
                ) : (
                  <SearchIcon sx={{ fontSize: "16px !important" }} />
                )
              }
              endIcon={<TuneIcon sx={{ fontSize: "15px !important" }} />}
              sx={{
                flex: 1,
                height: "40px",
                borderRadius: "44px !important",
                backgroundColor: mobileControlsOpen
                  ? "#4F1524 !important"
                  : "#FFFFFF !important",
                color: mobileControlsOpen
                  ? "#FFFFFF !important"
                  : "#4F1524 !important",
                border: "1px solid rgba(79, 21, 36, 0.35) !important",
                fontFamily: "'Cormorant Garamond', Georgia, serif !important",
                fontSize: "13.5px !important",
                fontWeight: 500,
                textTransform: "none",
                justifyContent: "space-between",
                px: "14px !important",
                boxShadow: "0px 4px 18px rgba(79, 21, 36, 0.08)",
                transition: "all 0.25s ease",
              }}
            >
              <Box
                component="span"
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {mobileControlsOpen
                  ? "Hide Search & Filters"
                  : hasActiveFilters
                    ? `Filtered · ${activeLevel2?.label || "All"}`
                    : "Search, Filter & Sort"}
              </Box>
            </Button>
          </Box>

          {/* Collapsible on Mobile (xs/sm), Always Visible on Desktop (md+) */}
          <Box
            sx={{
              display: {
                xs: mobileControlsOpen ? "block" : "none",
                md: "block",
              },
            }}
          >
            <Collapse in={mobileControlsOpen} timeout={220} unmountOnExit={false} sx={{ display: { xs: "block", md: "none" } }}>
              {/* Mobile wrapper renders the same controls smoothly */}
            </Collapse>

            <Paper
              elevation={0}
              sx={{
                width: "100% !important",
                height: {
                  xs: "42px !important",
                  sm: "46px !important",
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
                    xs: "17px",
                    sm: "19px",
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
                    xs: "12.5px !important",
                    sm: "14px !important",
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
                      xs: "12.5px !important",
                      sm: "14px !important",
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
                  xs: "10px !important",
                  sm: "22px !important",
                  md: "30px !important",
                },
                py: {
                  xs: "10px !important",
                  sm: "12px !important",
                  md: "8px !important",
                },
                m: "0px !important",
                gap: {
                  xs: "10px",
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
                  justifyContent: "flex-start",
                  gap: {
                    xs: "6px",
                    sm: "8px",
                    md: "10px",
                  },
                  flexWrap: {
                    xs: "nowrap",
                    md: "wrap",
                  },
                  overflowX: {
                    xs: "auto",
                    md: "visible",
                  },
                  overflowY: "hidden",
                  WebkitOverflowScrolling: "touch",
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  "&::-webkit-scrollbar": {
                    display: "none",
                  },
                }}
              >
                {level2Options.map((option) => {
                  const active = activeLevel2.key === option.key;

                  return (
                    <Button
                      key={option.key}
                      onClick={() => handleSelectLevel2(option.key)}
                      sx={{
                        width: "auto !important",
                        minWidth: "max-content !important",
                        flexShrink: 0,
                        height: {
                          xs: "32px",
                          sm: "38px",
                          md: "35px",
                        },
                        padding: {
                          xs: "0px 14px !important",
                          sm: "0px 18px !important",
                          md: "0px 16px !important",
                        },
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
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
                          xs: "12px",
                          sm: "13.5px",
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
                          width: { xs: "14px", md: "16px" },
                          height: { xs: "14px", md: "16px" },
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
                  width: {
                    xs: "100%",
                    md: "auto",
                  },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: {
                    xs: "space-between",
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
                      xs: "0px",
                      sm: "14px",
                      md: "16px",
                    },
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  Sort by
                </Typography>

                <FormControl
                  size="small"
                  sx={{
                    flex: {
                      xs: 1,
                      md: "unset",
                    },
                    width: {
                      xs: "100%",
                      md: "auto",
                    },
                  }}
                >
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
                        xs: "100% !important",
                        md: "170px !important",
                      },
                      minWidth: {
                        xs: "0 !important",
                        md: "170px !important",
                      },
                      height: {
                        xs: "34px",
                        sm: "38px",
                        md: "35px",
                      },
                      color: "#FFFFFF !important",
                      backgroundColor: "rgba(255, 255, 255, 0.06) !important",
                      borderRadius: "44px !important",
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontWeight: "400 !important",
                      fontSize: {
                        xs: "12px",
                        sm: "13.5px",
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
                        paddingLeft: "14px !important",
                        paddingRight: "26px !important",
                        paddingTop: "0px !important",
                        paddingBottom: "0px !important",
                        width: "100% !important",
                        boxSizing: "border-box !important",
                      },

                      "& .MuiSelect-icon": {
                        color: "#FFFFFF !important",
                        fontSize: "17px !important",
                        right: "10px !important",
                        top: "calc(50% - 8.5px) !important",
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
                              xs: "calc(100vw - 48px)",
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
                          minHeight: "28px !important",
                          px: "12px !important",
                          py: "4px !important",
                          lineHeight: "1.2 !important",
                          borderRadius: "9px",
                          fontFamily: "'Cormorant Garamond', serif !important",
                          fontSize: {
                            xs: "12px",
                            sm: "13.5px",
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
                    xs: "46px",
                    sm: "54px",
                    md: "50px",
                  },
                  minHeight: {
                    xs: "46px",
                    sm: "54px",
                    md: "50px",
                  },
                  mt: "3px !important",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "8px !important",
                  display: "flex",
                  alignItems: "center",
                  gap: {
                    xs: "6px",
                    sm: "8px",
                    md: "9px",
                  },
                  px: {
                    xs: "10px !important",
                    sm: "13px !important",
                    md: "16px !important",
                  },
                  py: "6px !important",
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
                          xs: "32px",
                          sm: "38px",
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
                          xs: "12px",
                          sm: "13.5px",
                          md: "15px",
                        },
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        boxSizing: "border-box",

                        "& .MuiChip-label": {
                          padding: {
                            xs: "0px 13px !important",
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
        </Box>

        <Container
          maxWidth={false}
          sx={{
            px: {
              xs: "10px !important",
              sm: "22px !important",
              md: "0px !important",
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
              sx={{ mt: "16px !important" }}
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
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(2, minmax(0, 1fr))",
                    md: "repeat(5, minmax(0, 1fr))",
                  },
                  gap: {
                    xs: "10px",
                    sm: "18px",
                    md: "12px",
                  },
                  mt: {
                    xs: "12px !important",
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
                      maxWidth: "100%",
                      height: {
                        xs: "240px",
                        sm: "320px",
                        md: "330px",
                      },
                      minHeight: {
                        xs: "240px",
                        sm: "320px",
                        md: "330px",
                      },
                      opacity: 1,
                      backgroundColor: "#FFFFFF",
                      borderRadius: {
                        xs: "16px",
                        md: "24px",
                      },
                      padding: {
                        xs: "8px 8px 10px !important",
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
                          xs: "110px",
                          sm: "150px",
                          md: "150px",
                        },
                        minHeight: {
                          xs: "110px",
                          sm: "150px",
                          md: "150px",
                        },
                        opacity: 1,
                        borderRadius: {
                          xs: "12px",
                          md: "24px",
                        },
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
                        fontSize: {
                          xs: "15px !important",
                          sm: "19px !important",
                          md: "22px !important",
                        },
                        color: "#000000",
                        transition: "color 0.2s ease",
                        lineHeight: "110% !important",
                        letterSpacing: "0% !important",
                        mt: { xs: "8px !important", md: "14px !important" },
                        mb: { xs: "4px !important", md: "8px !important" },
                        display: "-webkit-box",
                        WebkitLineClamp: { xs: 2, md: "unset" },
                        WebkitBoxOrient: "vertical",
                        overflow: { xs: "hidden", md: "visible" },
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
                          fontSize: {
                            xs: "11.5px !important",
                            sm: "13.5px !important",
                            md: "15px !important",
                          },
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
                          fontSize: {
                            xs: "11px !important",
                            sm: "13.5px !important",
                            md: "15px !important",
                          },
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
                        addingProductId === product.id ? null : (
                          <AddIcon sx={{ fontSize: { xs: "15px !important", md: "18px !important" } }} />
                        )
                      }
                      sx={{
                        width: { xs: "94%", md: "90%" },
                        maxWidth: "100%",
                        height: {
                          xs: "32px",
                          sm: "40px",
                          md: "42px",
                        },
                        minHeight: {
                          xs: "32px",
                          sm: "40px",
                          md: "42px",
                        },
                        padding: "0px 8px !important",
                        borderRadius: "44px",
                        backgroundColor: "#550011",
                        color: "#FFFFFF",
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "12.5px !important",
                          sm: "14px !important",
                          md: "15px !important",
                        },
                        fontWeight: "300 !important",
                        fontStyle: "normal !important",
                        lineHeight: "100% !important",
                        letterSpacing: "0% !important",
                        textTransform: "none",
                        boxShadow: "none",
                        mt: { xs: "8px !important", md: "12px !important" },
                        transition: "background-color 0.2s ease, color 0.2s ease",
                        "& .MuiButton-endIcon": {
                          marginLeft: {
                            xs: "4px !important",
                            sm: "10px !important",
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
                        <CircularProgress size={16} sx={{ color: "inherit" }} />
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
                      xs: "14px",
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