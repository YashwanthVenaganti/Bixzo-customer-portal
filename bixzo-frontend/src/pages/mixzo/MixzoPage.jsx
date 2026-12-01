"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  IconButton,
  InputAdornment,
  CircularProgress,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { MixzoHero } from "@/components/Mixzo";
import CartStatusSnackbar from "@/components/CartStatusSnackbar";
import { mixzoService } from "@/api/mixzoService";
import { cartService, normalizeCartResponse } from "@/api/cartService";
import { authService, getApiErrorMessage } from "@/api/authService";
import { useCart } from "@/context/CartContext";
import { seoService, SEO_ENTITY_TYPES } from "@/api";
import usePageSeo from "@/hooks/usePageSeo";

const burgundy = "#650015";
const FALLBACK_IMAGE = "/section2.1.svg";
const CITY_STORAGE_KEY = "bixzo_selected_city";
const CITY_CHANGE_EVENT = "bixzo_city_change";
const DEFAULT_CITY = "Hyderabad";

function subscribeCity(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(CITY_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CITY_CHANGE_EVENT, callback);
  };
}

function getCitySnapshot() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(CITY_STORAGE_KEY)?.trim() || DEFAULT_CITY;
}

function getCityServerSnapshot() {
  return "";
}

export default function MixzoPage({ onStartBuilding }) {
   const seo = usePageSeo(
    SEO_ENTITY_TYPES.PAGE,
    "Mixzo",
    "Mixzo"
  );

  const selectedCity = useSyncExternalStore(
    subscribeCity,
    getCitySnapshot,
    getCityServerSnapshot
  );
  const { replaceCart } = useCart();

  const [subcategories, setSubcategories] = useState([]);
  const [activeSubcategories, setActiveSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [productsById, setProductsById] = useState({});
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [boxTemplates, setBoxTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [showMore, setShowMore] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [cartPopup, setCartPopup] = useState({
    open: false,
    type: "success",
    message: "",
    requiresLogin: false,
  });

  const [flyingItems, setFlyingItems] = useState([]);
  const [landingSlotIndex, setLandingSlotIndex] = useState(null);

  const productImgRefs = useRef({});
  const slotRefs = useRef([]);
  const hasMountedSearchRef = useRef(false);
  const flyIdCounterRef = useRef(0);

  const maxItems = 6;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(async () => {
      if (cancelled) return;
      setLoading(true);
      setCatalogError("");

      try {
        const [subcatsResult, productsResult, templatesResult] =
          await Promise.all([
            mixzoService.getSubcategories(),
            mixzoService.getProducts({
              limit: 100,
              ...(selectedCity ? { city: selectedCity } : {}),
            }),
            mixzoService.getBoxTemplates(),
          ]);

        if (cancelled) return;

        const templates = Array.isArray(templatesResult) ? templatesResult : [];
        setBoxTemplates(templates);
        const preferredTemplate =
          templates.find((item) => item.is_active && item.max_items === 6) ||
          templates.find((item) => item.is_active && item.max_items >= 6) ||
          templates.find((item) => item.is_active) ||
          templates[0] ||
          null;

        let resolvedTemplate = preferredTemplate;
        if (preferredTemplate?.id) {
          try {
            const detail = await mixzoService.getBoxTemplateById(
              preferredTemplate.id
            );
            if (!cancelled && detail) {
              resolvedTemplate = detail;
            }
          } catch {
          }
        }
        if (cancelled) return;
        setActiveTemplate(resolvedTemplate);

        let loadedProducts = productsResult?.products || [];
        if (
          loadedProducts.length === 0 &&
          resolvedTemplate?.allowed_products?.length > 0
        ) {
          loadedProducts = resolvedTemplate.allowed_products;
        }
        setProducts(loadedProducts);
        setProductsById((prev) => {
          const next = { ...prev };
          loadedProducts.forEach((product) => {
            if (product?.id) next[product.id] = product;
          });
          return next;
        });

        let resolvedSubcategories = (subcatsResult || []).filter(
          (item) => item && item.is_active !== false
        );
        if (resolvedSubcategories.length === 0 && loadedProducts.length > 0) {
          const derivedMap = new Map();
          loadedProducts.forEach((product) => {
            const key = product.subcategory_id || product.subcategory;
            if (key && !derivedMap.has(key)) {
              derivedMap.set(key, {
                id: product.subcategory_id || product.subcategory,
                name: product.subcategory || product.subcategory_id,
              });
            }
          });
          resolvedSubcategories = Array.from(derivedMap.values());
        }
        setSubcategories(resolvedSubcategories);

        setActiveSubcategories((previous) => {
          const validPrev = previous.filter((id) =>
            resolvedSubcategories.some((sub) => sub.id === id)
          );
          if (validPrev.length > 0) return validPrev;

          const withProducts = resolvedSubcategories.filter((sub) =>
            loadedProducts.some(
              (product) =>
                product.subcategory_id === sub.id ||
                (sub.name &&
                  product.subcategory?.toLowerCase() === sub.name.toLowerCase())
            )
          );
          const initialSubs =
            withProducts.length > 0 ? withProducts : resolvedSubcategories;
          return initialSubs.slice(0, 2).map((sub) => sub.id);
        });
      } catch (err) {
        if (!cancelled) {
          setCatalogError(
            getApiErrorMessage(err, "Unable to load MIXZO menu right now.")
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedCity]);

  useEffect(() => {
    if (!hasMountedSearchRef.current) {
      hasMountedSearchRef.current = true;
      return;
    }

    let cancelled = false;
    queueMicrotask(async () => {
      try {
        const result = await mixzoService.getProducts({
          limit: 100,
          ...(selectedCity ? { city: selectedCity } : {}),
          ...(debouncedSearch ? { search: debouncedSearch } : {}),
        });
        if (cancelled) return;
        const fetched = result?.products || [];
        setProducts(fetched);
        setProductsById((prev) => {
          const next = { ...prev };
          fetched.forEach((product) => {
            if (product?.id) next[product.id] = product;
          });
          return next;
        });
      } catch {
      }
    });

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, selectedCity]);

  const toggleSubcategory = (subcategoryId) => {
    setActiveSubcategories((previous) =>
      previous.includes(subcategoryId)
        ? previous.filter((item) => item !== subcategoryId)
        : [...previous, subcategoryId]
    );
  };

  const triggerFlyAnimation = (productId, targetSlotIndex) => {
    const product =
      productsById[productId] || products.find((item) => item.id === productId);
    const sourceEl = productImgRefs.current[productId];
    const targetEl = slotRefs.current[targetSlotIndex];

    if (!product || !sourceEl || !targetEl) return;

    const sourceRect = sourceEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;

    flyIdCounterRef.current += 1;
    const flyId = `${productId}-${flyIdCounterRef.current}`;

    setFlyingItems((prev) => [
      ...prev,
      {
        id: flyId,
        image: product.image || FALLBACK_IMAGE,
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

  const selectedItems = useMemo(
    () =>
      selectedProducts
        .map((id, index) => {
          const product =
            productsById[id] || products.find((item) => item.id === id);

          return product ? { ...product, selectionIndex: index } : null;
        })
        .filter(Boolean),
    [selectedProducts, productsById, products]
  );

  const isProductSelected = (productId) =>
    selectedProducts.includes(productId);

  const getSubcategoryProducts = (subcategory) =>
    products.filter((product) => {
      const matchesSubcategory =
        product.subcategory_id === subcategory.id ||
        (subcategory.name &&
          product.subcategory?.toLowerCase() === subcategory.name.toLowerCase());
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesSubcategory && matchesSearch;
    });

  const handleCloseCartPopup = () => {
    setCartPopup((previous) => ({ ...previous, open: false }));
  };

  const handleContinue = async () => {
    const selectedCount = selectedProducts.length;
    if (selectedCount !== maxItems || submitting) {
      return;
    }

    if (!authService.isAuthenticated()) {
      setCartPopup({
        open: true,
        type: "error",
        message: "Please log in to create your MIXZO box and add it to cart.",
        requiresLogin: true,
      });
      return;
    }

    const matchingTemplate =
      boxTemplates.find(
        (template) =>
          template.is_active !== false &&
          template.max_items === maxItems &&
          template.min_items <= selectedCount
      ) ||
      boxTemplates.find(
        (template) =>
          template.is_active !== false &&
          selectedCount >= template.min_items &&
          selectedCount <= template.max_items
      ) ||
      activeTemplate ||
      boxTemplates[0] ||
      null;

    if (!matchingTemplate?.id) {
      setCartPopup({
        open: true,
        type: "error",
        message:
          "No MIXZO box template is available right now. Please try again.",
        requiresLogin: false,
      });
      return;
    }

    const quantityByProductId = new Map();
    selectedProducts.forEach((productId) => {
      quantityByProductId.set(
        productId,
        (quantityByProductId.get(productId) || 0) + 1
      );
    });

    const itemsPayload = Array.from(quantityByProductId.entries()).map(
      ([product_id, quantity]) => ({ product_id, quantity })
    );

    setSubmitting(true);
    try {
      const createdBox = await mixzoService.createCustomBox({
        template_id: matchingTemplate.id,
        box_name: matchingTemplate.name || "My Custom MIXZO Box",
        quantity: 1,
        items: itemsPayload,
      });

      if (onStartBuilding) {
        onStartBuilding(selectedItems, createdBox);
      }

      if (!createdBox?.id) {
        throw new Error("Created custom box did not return an ID.");
      }

      await cartService.addCartItem({
        item_type: "MIXZO_CUSTOM_BOX",
        reference_id: createdBox.id,
        quantity: 1,
      });

      try {
        const cartRes = await cartService.getCart();
        const normalized = normalizeCartResponse(cartRes);
        replaceCart(normalized.items);
      } catch {
      }

      setSelectedProducts([]);
      setCartPopup({
        open: true,
        type: "success",
        message: "Your custom MIXZO box has been created and added to cart.",
        requiresLogin: false,
      });
    } catch (err) {
      setCartPopup({
        open: true,
        type: "error",
        message: getApiErrorMessage(
          err,
          "Failed to create and add MIXZO box to cart."
        ),
        requiresLogin: err?.response?.status === 401,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <MixzoHero />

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
            {subcategories.map((subcategory) => {
              const active = activeSubcategories.includes(subcategory.id);

              return (
                <Button
                  key={subcategory.id}
                  onClick={() => toggleSubcategory(subcategory.id)}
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
                  <Box
                    component="span"
                    sx={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {subcategory.name}
                  </Box>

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
                  Choose any {maxItems} items from our MIXZO menu.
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

              {loading ? (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    py: "40px !important",
                    gap: "12px",
                  }}
                >
                  <CircularProgress size={28} sx={{ color: burgundy }} />
                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontSize: "13px",
                      color: "#666666",
                    }}
                  >
                    Loading MIXZO menu...
                  </Typography>
                </Box>
              ) : catalogError ? (
                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontSize: "13px",
                    color: "#B3261E",
                    textAlign: "center",
                    padding: "25px !important",
                  }}
                >
                  {catalogError}
                </Typography>
              ) : (
                <>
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
                    {subcategories
                      .filter((subcategory) =>
                        activeSubcategories.includes(subcategory.id)
                      )
                      .map((subcategory) => {
                        const subcategoryProducts =
                          getSubcategoryProducts(subcategory);

                        if (!subcategoryProducts.length) return null;

                        const expanded = Boolean(showMore[subcategory.id]);

                        const visibleProducts = expanded
                          ? subcategoryProducts
                          : subcategoryProducts.slice(0, 4);

                        return (
                          <Box key={subcategory.id}>
                            <Typography
                              sx={{
                                fontFamily:
                                  "'Cormorant Garamond', serif !important",
                                fontWeight: "400 !important",
                                fontStyle: "normal !important",
                                fontSize: "16px !important",
                                color: "#282020",
                                lineHeight: "100% !important",
                                letterSpacing: "0% !important",
                                marginBottom: "9px !important",
                              }}
                            >
                              {subcategory.name}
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
                                        const index = selectedProducts.indexOf(
                                          product.id
                                        );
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
                                      backgroundColor: selected
                                        ? "#ECFFF3"
                                        : "#F7F7F7",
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
                                        !selected &&
                                        selectedProducts.length >= maxItems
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
                                        src={product.image || FALLBACK_IMAGE}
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
                                          fontFamily:
                                            "'Cormorant Garamond', serif !important",
                                          fontWeight: "400 !important",
                                          fontStyle: "normal !important",
                                          fontSize: {
                                            xs: "13px !important",
                                            md: "13.5px !important",
                                          },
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
                                          fontFamily:
                                            "'Source Serif 4', serif !important",
                                          fontSize: {
                                            xs: "11px !important",
                                            md: "11.5px !important",
                                          },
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
                                          const index =
                                            selectedProducts.indexOf(
                                              product.id
                                            );
                                          removeProduct(index);
                                        } else {
                                          addProduct(product.id);
                                        }
                                      }}
                                      disabled={
                                        !selected &&
                                        selectedProducts.length >= maxItems
                                      }
                                      sx={{
                                        position: "absolute",
                                        right: "8px",
                                        bottom: "8px",
                                        width: "22px !important",
                                        height: "22px !important",
                                        padding: "0px !important",
                                        backgroundColor: selected
                                          ? "#00A94F"
                                          : burgundy,
                                        color: "#FFFFFF",
                                        transition:
                                          "transform 0.2s ease, background-color 0.2s ease",
                                        "&:hover": {
                                          backgroundColor: selected
                                            ? "#008D42"
                                            : "#85001D",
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

                            {subcategoryProducts.length > 4 && (
                              <Button
                                fullWidth
                                onClick={() =>
                                  setShowMore((previous) => ({
                                    ...previous,
                                    [subcategory.id]: !previous[subcategory.id],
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

                  {subcategories
                    .filter((subcategory) =>
                      activeSubcategories.includes(subcategory.id)
                    )
                    .every(
                      (subcategory) =>
                        !getSubcategoryProducts(subcategory).length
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
                      No products found. Select a subcategory to explore.
                    </Typography>
                  )}
                </>
              )}
            </Box>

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
                    Add {maxItems} favourites to build your box.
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
                    Total {selectedProducts.length}/{maxItems}
                  </Typography>
                </Box>
              </Box>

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
                              src={product.image || FALLBACK_IMAGE}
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
                            const availableProduct =
                              products.find(
                                (item) => !isProductSelected(item.id)
                              ) || products[0];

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

              <Button
                fullWidth
                disabled={selectedProducts.length !== maxItems || submitting}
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
                {submitting ? "Adding..." : "Continue"}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <CartStatusSnackbar
        popup={cartPopup}
        onClose={handleCloseCartPopup}
        fallbackRedirect="/mixzo"
      />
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