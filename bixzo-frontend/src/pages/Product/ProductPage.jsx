
"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Chip,
  IconButton,
  Divider,
  Grid,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import StarIcon from "@mui/icons-material/Star";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";

import { useCart } from "@/context/CartContext";

const BURGUNDY = "#590018";
const DARK_BURGUNDY = "#4D0013";
const PAGE_BACKGROUND = "#FFF3F3";
const TEXT_COLOR = "#302327";

const DEFAULT_PRODUCT = {
  id: 1,
  name: "THE CELEBRATION BOX",
  price: 789,
  image: "/products/celebration-box.png",
  category: "Gift Boxes",
  type: "Veg",
  description:
    "Truffles, baklava, biscotti, macarons and gilded almonds.",
};

const SNACK_IMAGES = [
  {
    id: 1,
    name: "Choco Chip Cookies",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",
    price: 89,
    category: "Cookies",
  },
  {
    id: 2,
    name: "Butter Popcorn",
    image:
      "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=500",
    price: 49,
    category: "Popcorn",
  },
  {
    id: 3,
    name: "Chocolate Biscuits",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500",
    price: 69,
    category: "Biscuits",
  },
  {
    id: 4,
    name: "Chocolate Brownie",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500",
    price: 99,
    category: "Desserts",
  },
  {
    id: 5,
    name: "Golden Cookies",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500",
    price: 79,
    category: "Cookies",
  },
  {
    id: 6,
    name: "Crunchy Snacks",
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500",
    price: 59,
    category: "Snacks",
  },
  {
    id: 7,
    name: "Sweet Treats",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=500",
    price: 89,
    category: "Sweets",
  },
  {
    id: 8,
    name: "Assorted Snacks",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500",
    price: 69,
    category: "Snacks",
  },
];

const BOX_THUMBNAILS = [
  "/products/celebration-box.png",
  "/products/celebration-box-2.png",
  "/products/celebration-box-3.png",
];

function subscribe(callback) {
  if (typeof window === "undefined") return () => { };

  window.addEventListener("storage", callback);
  window.addEventListener("bixzo_product_selected", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("bixzo_product_selected", callback);
  };
}

function getSnapshot() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("selectedProduct") || "";
}

function getServerSnapshot() {
  return "";
}

export default function ProductPage() {
  const router = useRouter();
  const { addToCart } = useCart();

  const storedJson = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const [selectedOverride, setSelectedOverride] = useState(null);
  const [quantity, setQuantity] = useState(12);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [randomSnacks] = useState(SNACK_IMAGES);
  const [selectedSnacks, setSelectedSnacks] = useState([]);
  const [productInfoOpen, setProductInfoOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(true);
  const product = useMemo(() => {
    if (selectedOverride) return selectedOverride;

    if (storedJson) {
      try {
        const parsed = JSON.parse(storedJson);

        if (parsed && (parsed.name || parsed.title)) {
          return { ...DEFAULT_PRODUCT, ...parsed };
        }
      } catch (error) {
        console.error("Error reading selected product:", error);
      }
    }

    return DEFAULT_PRODUCT;
  }, [storedJson, selectedOverride]);

  const productName = product.name || product.title || DEFAULT_PRODUCT.name;
  const productPrice = product.price || DEFAULT_PRODUCT.price;
  const productImage = product.image || DEFAULT_PRODUCT.image;
  const productDescription =
    product.description || DEFAULT_PRODUCT.description;

  const handleSelectRelated = (item) => {
    const selectedProduct = {
      ...item,
      title: item.name,
      type: "Veg",
    };

    setSelectedOverride(selectedProduct);
    setQuantity(1);
    setSelectedImage(0);

    if (typeof window !== "undefined") {
      localStorage.setItem(
        "selectedProduct",
        JSON.stringify(selectedProduct)
      );

      sessionStorage.setItem(
        "selectedProduct",
        JSON.stringify(selectedProduct)
      );

      window.dispatchEvent(new Event("bixzo_product_selected"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleAddToCart = () => {
    const itemToAdd = {
      id: product.id,
      title: productName,
      name: productName,
      price: productPrice,
      image: productImage,
      category: product.category || "Snacks",
      type: product.type || "Veg",
    };

    addToCart(itemToAdd, quantity);
    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 2500);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/cart");
  };

  const handleSnackToggle = (snack) => {
    setSelectedSnacks((previous) =>
      previous.includes(snack.id)
        ? previous.filter((id) => id !== snack.id)
        : [...previous, snack.id]
    );
  };

  const insideBox = randomSnacks.slice(0, 5);
  const recommendedSnacks = randomSnacks.slice(3, 8);

  const productImages = [
    productImage,
    ...BOX_THUMBNAILS.filter((image) => image !== productImage),
  ].slice(0, 3);

  return (
    <>


      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          display: "flow-root",
          background: {
            xs: "linear-gradient(to bottom, #5C1628 0px, #5C1628 70px, #FFF3F3 70px)",
            md: "linear-gradient(to bottom, #5C1628 0px, #5C1628 100px, #FFF3F3 100px)",
          },
          py: {
            xs: "14px !important",
            sm: "20px !important",
            md: "25px !important",
          },
        }}
      >
        <Container
          maxWidth="xl"
          sx={{
            px: {
              xs: "12px !important",
              sm: "22px !important",
              md: "35px !important",
            },
            mt: { xs: "70px !important", md: "100px !important" }
          }}
        >
          {/* HEADER / BREADCRUMB */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: "24px !important",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Box
                component="button"
                onClick={() => router.back()}
                sx={{
                  width: "32px",
                  height: "23px",
                  minWidth: "32px",
                  border: "none",
                  borderRadius: "20px",
                  backgroundColor: BURGUNDY,
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: "17px",
                  lineHeight: 1,
                }}
              >
                ←
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "24px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textTransform: "uppercase",
                  color: "#302327",
                }}
              >
                THE CELEBRATION BOX
              </Typography>
            </Box>


          </Box>


          <Grid
            container
            spacing={{
              xs: "16px",
              md: "22px",
            }}
            alignItems="flex-start"
          >

            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  maxWidth: {
                    xs: "100%",
                    lg: "773px",
                  },
                  height: {
                    xs: "280px",
                    sm: "380px",
                    md: "480px",
                    lg: "571px",
                  },
                  opacity: 1,
                  overflow: "hidden",
                  borderRadius: "24px",
                }}
              >
                <Chip
                  label="Best Seller"
                  sx={{
                    position: "absolute",
                    top: { xs: "12px", md: "18px" },
                    left: { xs: "12px", md: "19px" },
                    zIndex: 2,
                    width: { xs: "102px", md: "117px" },
                    height: { xs: "34px", md: "41px" },
                    opacity: 1,
                    borderRadius: "44px",
                    background: "linear-gradient(96.09deg, #80001A 8.82%, #E29C53 101.65%)",
                    color: "#FFFFFF",
                    fontFamily: "Delight, sans-serif",
                    fontSize: { xs: "11px", md: "13px" },
                    fontWeight: 400,
                    lineHeight: "100%",
                    padding: { xs: "8px 10px", md: "11px 12px" },
                    "& .MuiChip-label": {
                      padding: 0,
                      color: "#FFFFFF",
                    },
                  }}
                />

                <Box
                  component="img"
                  src={productImages[selectedImage] || productImage}
                  alt={productName}
                  onError={(event) => {
                    event.currentTarget.src = productImage;
                  }}
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    transition: "transform 0.4s ease",
                    "&:hover": {
                      transform: "scale(1.04)",
                    },
                  }}
                />
              </Box>


              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 250px)",
                  gap: "7px",
                  mt: "20px !important",
                }}
              >
                {productImages.map((image, index) => (
                  <Box
                    key={image + index}
                    onClick={() => setSelectedImage(index)}
                    sx={{
                      width: "100%",
                      maxWidth: { xs: "100%", md: "250px" },
                      height: { xs: "85px", sm: "120px", md: "151px" },
                      boxSizing: "border-box",
                      borderRadius: "24px",
                      overflow: "hidden",
                      backgroundColor: "#FFFFFF",
                      border:
                        selectedImage === index
                          ? "1.5px solid #550011"
                          : "1px solid #EBD9DC",
                      opacity: 1,
                      cursor: "pointer",
                    }}
                  >
                    <Box
                      component="img"
                      src={image}
                      alt={`${productName} view ${index + 1}`}
                      onError={(event) => {
                        event.currentTarget.src = productImage;
                      }}
                      sx={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* RIGHT: PRODUCT INFORMATION */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  pt: {
                    xs: "0px",
                    md: "5px",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    mb: "8px !important",
                  }}
                >


                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: { xs: "8px", md: "10px" },
                      minWidth: { xs: "105px", md: "120px" },
                      height: { xs: "36px", md: "42px" },
                      backgroundColor: "#FFD1DC",
                      borderRadius: "44px",
                      px: { xs: "16px", md: "20px" },
                      py: { xs: "8px", md: "10px" },
                    }}
                  >
                    {/* Indian Non-Veg Symbol (Red Square + Red Upward Triangle) */}
                    <Box
                      sx={{
                        width: { xs: "15px", md: "17px" },
                        height: { xs: "15px", md: "17px" },
                        border: "1.4px solid #D10000",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: 0,
                          height: 0,
                          borderLeft: "4.5px solid transparent",
                          borderRight: "4.5px solid transparent",
                          borderBottom: "8px solid #D10000",
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: { xs: "12px", md: "14px" },
                        fontWeight: 400,
                        color: "#241719",
                        lineHeight: 1,
                      }}
                    >
                      Non-Veg
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  component="h1"
                  sx={{
                    fontFamily: "Alga, serif",
                    fontSize: {
                      xs: "26px",
                      sm: "30px",
                      md: "33px",
                      lg: "36px",
                    },
                    fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                    fontStyle: "normal",
                    color: TEXT_COLOR,
                    lineHeight: {
                      xs: "110%",
                      md: "100%",
                    },
                    letterSpacing: "0%",
                    textTransform: "uppercase",
                  }}
                >
                  {productName}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: {
                      xs: "13px",
                      sm: "14px",
                      md: "16px",
                    },
                    fontWeight: 300,
                    color: "#000000",
                    lineHeight: {
                      xs: "120%",
                      md: "100%",
                    },
                    letterSpacing: "0%",
                    mt: "15px !important",
                  }}
                >
                  {productDescription}
                </Typography>


                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    flexWrap: "wrap",
                    gap: { xs: "12px", md: "30px" },
                    mt: "30px !important",
                  }}
                >
                  {/* PRICE & UNIT */}
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "baseline",
                      gap: "6px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: {
                          xs: "26px",
                          sm: "30px",
                          md: "34px",
                          lg: "36px",
                        },
                        fontWeight: 600,
                        fontStyle: "normal",
                        color: "#000000",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        textTransform: "uppercase",
                      }}
                    >
                      ₹{productPrice}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: {
                          xs: "15px",
                          sm: "17px",
                          md: "24px",
                        },
                        fontWeight: 300,
                        color: "#160D0E",
                        lineHeight: 1,
                      }}
                    >
                      / Pack
                    </Typography>
                  </Box>

                  {/* MINIMUM ORDER PILL BADGE */}
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: { xs: "8px", md: "10px" },
                      height: { xs: "34px", md: "38px" },
                      px: { xs: "14px !important", md: "18px !important" },
                      borderRadius: "44px",
                      border: "0.5px solid #780018",
                      backgroundColor: "transparent",
                    }}
                  >
                    {/* Concentric Dot Indicator */}
                    <Box
                      sx={{
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        backgroundColor: "#F9C5D1",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "#4A000E",
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: { xs: "11px", md: "13px" },
                        color: "#160D0E",
                        lineHeight: 1,
                      }}
                    >
                      <Box component="span" sx={{ fontWeight: 700 }}>
                        Minimum Order:
                      </Box>{" "}
                      <Box component="span" sx={{ fontWeight: 400 }}>
                        10 Boxes
                      </Box>
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    width: "100%",
                    maxWidth: {
                      xs: "100%",
                      md: "512px",
                    },
                    height: "0px",
                    opacity: 1,
                    borderTop: "0.5px solid #FFA1B4",
                    mt: "50px !important"
                  }}
                />

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    mt: "20px !important",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: {
                        xs: "145px",
                        sm: "160px",
                        md: "177px",
                      },
                      height: {
                        xs: "48px",
                        sm: "54px",
                        md: "60px",
                      },
                      opacity: 1,
                      border: "1px solid #E5D4D7",
                      borderRadius: "44px",
                      backgroundColor: "#FFFFFF",
                      px: {
                        xs: "12px !important",
                        md: "16px !important",
                      },
                    }}
                  >
                    <IconButton
                      size="small"
                      onClick={() => setQuantity((previous) => Math.max(1, previous - 1))}
                      sx={{
                        width: { xs: "30px", md: "34px" },
                        height: { xs: "30px", md: "34px" },
                        color: BURGUNDY,
                      }}
                    >
                      <RemoveIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                    </IconButton>

                    <Typography
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: {
                          xs: "18px",
                          sm: "21px",
                          md: "24px",
                        },
                        fontWeight: 500,
                        fontStyle: "normal",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        minWidth: "28px",
                        textAlign: "center",
                        color: BURGUNDY,
                      }}
                    >
                      {quantity}
                    </Typography>

                    <IconButton
                      size="small"
                      onClick={() => setQuantity((previous) => previous + 1)}
                      sx={{
                        width: { xs: "30px", md: "34px" },
                        height: { xs: "30px", md: "34px" },
                        color: BURGUNDY,
                      }}
                    >
                      <AddIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                    </IconButton>
                  </Box>
                </Box>


                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px",
                    mt: "20px !important",
                  }}
                >
                  <Button
                    onClick={handleAddToCart}
                    startIcon={
                      isAdded ? (
                        <CheckCircleOutlineIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                      ) : (
                        <ShoppingCartOutlinedIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                      )
                    }
                    sx={{
                      width: "100%",
                      maxWidth: {
                        xs: "100%",
                        md: "348px",
                      },
                      height: {
                        xs: "48px",
                        sm: "54px",
                        md: "60px",
                      },
                      opacity: 1,
                      borderRadius: "44px",
                      backgroundColor: isAdded ? "#287A43" : BURGUNDY,
                      color: "#FFFFFF",
                      fontFamily: "Delight, sans-serif",
                      fontSize: {
                        xs: "13px",
                        sm: "14px",
                        md: "16px",
                      },
                      fontWeight: 400,
                      lineHeight: "100%",
                      textTransform: "none",
                      px: { xs: "18px !important", md: "24px !important" },
                      "&:hover": {
                        backgroundColor: isAdded ? "#216638" : "#75001F",
                      },
                    }}
                  >
                    {isAdded ? "Added to Cart" : "Add To Cart"}
                  </Button>

                  <Button
                    onClick={handleBuyNow}
                    variant="outlined"
                    sx={{
                      width: {
                        xs: "130px",
                        sm: "145px",
                        md: "158px",
                      },
                      height: {
                        xs: "48px",
                        sm: "54px",
                        md: "60px",
                      },
                      minWidth: 0,
                      opacity: 1,
                      borderRadius: "44px",
                      border: "0.5px solid #550011",
                      color: "#550011",
                      backgroundColor: "#FFFFFF",
                      fontFamily: "Alga, serif",
                      fontSize: {
                        xs: "15px",
                        sm: "17px",
                        md: "20px",
                      },
                      fontWeight: 400,
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      textTransform: "none",
                      whiteSpace: "nowrap",
                      px: { xs: "14px !important", md: "18px !important" },
                      "&:hover": {
                        border: "0.5px solid #550011",
                        backgroundColor: "#FFF0F2",
                        color: "#550011",
                      },
                    }}
                  >
                    Go To Cart
                  </Button>
                </Box>



                <Paper
                  elevation={0}
                  sx={{
                    width: "100%",
                    maxWidth: {
                      xs: "100%",
                      md: "512px",
                    },
                    mt: "16px !important",
                    p: {
                      xs: "20px 22px !important",
                      md: "26px 32px !important",
                    },
                    borderRadius: "24px",
                    backgroundColor: productInfoOpen ? "#4A000E" : "transparent",
                    border: productInfoOpen ? "0.5px solid #4A000E" : "0.5px solid #550011",
                    color: productInfoOpen ? "#FFFFFF" : "#160D0E",
                    transition: "all 0.25s ease",
                  }}
                >

                  <Box
                    onClick={() => setProductInfoOpen((prev) => !prev)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      mb: productInfoOpen ? { xs: "16px", md: "20px" } : 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: {
                          xs: "17px",
                          sm: "18px",
                          md: "20px",
                        },
                        fontWeight: 400,
                        fontStyle: "normal",
                        color: productInfoOpen ? "#FFFFFF" : "#160D0E",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        mb: productInfoOpen ? "20px !important" : "0px !important"
                      }}
                    >
                      Product Information
                    </Typography>

                    <IconButton
                      size="small"
                      sx={{
                        color: productInfoOpen ? "#FFFFFF" : "#160D0E",
                        p: 0,
                        mb: productInfoOpen ? "20px !important" : "0px !important"
                      }}
                    >
                      {productInfoOpen ? (
                        <RemoveIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                      ) : (
                        <AddIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                      )}
                    </IconButton>
                  </Box>


                  {productInfoOpen && (
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: { xs: "12px", md: "15px" },
                      }}
                    >
                      {[
                        "Freshly prepared using premium ingredients.",
                        "Shelf life: Best consumed within 24 hours.",
                        "Storage: Keep refrigerated at 4°C or below.",
                        "Packaging: Hygienically sealed gift box.",
                      ].map((text) => (
                        <Box
                          key={text}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: { xs: "12px", md: "14px" },
                          }}
                        >

                          <Box
                            sx={{
                              width: "12px",
                              height: "12px",
                              borderRadius: "50%",
                              border: "3px solid #FFA1B4",
                              backgroundColor: "transparent",
                              flexShrink: 0,
                            }}
                          />

                          <Typography
                            sx={{
                              fontFamily: "Montserrat, sans-serif",
                              fontSize: {
                                xs: "13px",
                                sm: "14px",
                                md: "16px",
                              },
                              fontWeight: 300,
                              fontStyle: "normal",
                              color: "#F7E8EB",
                              lineHeight: {
                                xs: "130%",
                                md: "100%",
                              },
                              letterSpacing: "0%",
                            }}
                          >
                            {text}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Paper>


                <Paper
                  elevation={0}
                  sx={{
                    width: "100%",
                    maxWidth: {
                      xs: "100%",
                      md: "512px",
                    },
                    mt: "16px !important",
                    p: {
                      xs: "20px 22px !important",
                      md: "26px 32px !important",
                    },
                    borderRadius: "24px",
                    backgroundColor: deliveryOpen ? "#4A000E" : "transparent",
                    border: deliveryOpen ? "0.5px solid #4A000E" : "0.5px solid #550011",
                    color: deliveryOpen ? "#FFFFFF" : "#160D0E",
                    transition: "all 0.25s ease",
                  }}
                >

                  <Box
                    onClick={() => setDeliveryOpen((prev) => !prev)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      mb: deliveryOpen ? { xs: "16px", md: "20px" } : 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: {
                          xs: "17px",
                          sm: "18px",
                          md: "20px",
                        },
                        fontWeight: 400,
                        fontStyle: "normal",
                        color: deliveryOpen ? "#FFFFFF" : "#160D0E",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        mb: deliveryOpen ? "20px !important" : "0px !important"
                      }}
                    >
                      Delivery Information
                    </Typography>

                    <IconButton
                      size="small"
                      sx={{
                        color: deliveryOpen ? "#FFFFFF" : "#160D0E",
                        p: 0,
                        mb: deliveryOpen ? "20px !important" : "0px !important"
                      }}
                    >
                      {deliveryOpen ? (
                        <RemoveIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                      ) : (
                        <AddIcon sx={{ fontSize: { xs: "18px", md: "20px" } }} />
                      )}
                    </IconButton>
                  </Box>


                  {deliveryOpen && (
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: { xs: "12px", md: "15px" },
                      }}
                    >
                      {[
                        "Minimum order: 10 boxes per item.",
                        "Advance ordering: 10 hours.",
                        "Delivery cities: Hyderabad and Bengaluru.",
                        "Delivery date and time: Subject to availability.",
                      ].map((text) => (
                        <Box
                          key={text}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: { xs: "12px", md: "14px" },
                          }}
                        >

                          <Box
                            sx={{
                              width: "12px",
                              height: "12px",
                              borderRadius: "50%",
                              border: "3px solid #FFA1B4",
                              backgroundColor: "transparent",
                              flexShrink: 0,
                            }}
                          />

                          <Typography
                            sx={{
                              fontFamily: "Montserrat, sans-serif",
                              fontSize: {
                                xs: "13px",
                                sm: "14px",
                                md: "16px",
                              },
                              fontWeight: 300,
                              fontStyle: "normal",
                              color: "#F7E8EB",
                              lineHeight: {
                                xs: "130%",
                                md: "100%",
                              },
                              letterSpacing: "0%",
                            }}
                          >
                            {text}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Paper>



              </Box>
            </Grid>
          </Grid>


          <Box
            sx={{
              mt: {
                xs: "25px !important",
                md: "60px !important",
              },
            }}
          >
            <Typography
              component="h2"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: {
                  xs: "26px",
                  sm: "30px",
                  md: "33px",
                  lg: "36px",
                },
                fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                fontStyle: "normal",
                color: TEXT_COLOR,
                lineHeight: {
                  xs: "110%",
                  md: "100%",
                },
                letterSpacing: "0%",
                textTransform: "uppercase",
                mb: "10px !important",
              }}
            >
              What&rsquo;s inside the box!
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(3, minmax(0, 1fr))",
                  md: "repeat(5, minmax(0, 1fr))",
                },
                gap: { xs: "12px", md: "16px" },
              }}
            >
              {insideBox.map((snack) => (
                <Paper
                  key={snack.id}
                  elevation={0}
                  sx={{
                    width: "100%",
                    maxWidth: { xs: "100%", md: "244px" },
                    height: { xs: "auto", md: "195px" },
                    minWidth: 0,
                    opacity: 1,
                    p: { xs: "12px !important", md: "14px !important" },
                    borderRadius: "24px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #F0E2E4",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={snack.image}
                    alt={snack.name}
                    loading="lazy"
                    sx={{
                      width: { xs: "84px", sm: "92px", md: "120px" },
                      height: { xs: "84px", sm: "92px", md: "120px" },
                      aspectRatio: "1 / 1",
                      objectFit: "cover",
                      borderRadius: "14px",
                      flexShrink: 0,
                    }}
                  />

                  <Typography
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: {
                        xs: "15px",
                        sm: "17px",
                        md: "20px",
                      },
                      fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                      fontStyle: "normal",
                      color: TEXT_COLOR,
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      textAlign: "center",
                      mt: "10px !important",
                    }}
                  >
                    {snack.name}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: { xs: "11px", md: "12px" },
                      fontWeight: 300,
                      color: "#000000",
                      lineHeight: "100%",
                      mt: "4px !important",
                    }}
                  >
                    ₹{snack.price}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Box>


          <Box
            sx={{
              mt: {
                xs: "25px !important",
                md: "50px !important",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: { xs: "14px !important", md: "20px !important" },
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: {
                    xs: "26px",
                    sm: "30px",
                    md: "33px",
                    lg: "36px",
                  },
                  fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                  fontStyle: "normal",
                  color: TEXT_COLOR,
                  lineHeight: {
                    xs: "110%",
                    md: "100%",
                  },
                  letterSpacing: "0%",
                  textTransform: "uppercase",
                }}
              >
                YOU MIGHT ALSO LIKE
              </Typography>

              
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(3, minmax(0, 1fr))",
                  md: "repeat(5, minmax(0, 1fr))",
                },
                gap: { xs: "12px", md: "16px" },
              }}
            >
              {recommendedSnacks.map((snack) => {
                const selected = selectedSnacks.includes(snack.id);

                return (
                  <Paper
                    key={snack.id}
                    elevation={0}
                    onClick={() => handleSnackToggle(snack)}
                    sx={{
                      position: "relative",
                      width: "100%",
                      maxWidth: { xs: "100%", md: "244px" },
                      height: { xs: "auto", md: "195px" },
                      minWidth: 0,
                      opacity: 1,
                      p: { xs: "12px !important", md: "14px !important" },
                      borderRadius: "24px",
                      backgroundColor: "#FFFFFF",
                      border: selected ? "1px solid #A0002A" : "1px solid #F0E2E4",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        borderColor: BURGUNDY,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: "12px",
                        right: "12px",
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        backgroundColor: selected ? "#287A43" : BURGUNDY,
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1,
                      }}
                    >
                      {selected ? (
                        <CheckCircleOutlineIcon sx={{ fontSize: "14px" }} />
                      ) : (
                        <AddIcon sx={{ fontSize: "14px" }} />
                      )}
                    </Box>

                    <Box
                      component="img"
                      src={snack.image}
                      alt={snack.name}
                      loading="lazy"
                      sx={{
                        width: { xs: "84px", sm: "92px", md: "120px" },
                        height: { xs: "84px", sm: "92px", md: "120px" },
                        aspectRatio: "1 / 1",
                        objectFit: "cover",
                        borderRadius: "14px",
                        flexShrink: 0,
                      }}
                    />

                    <Typography
                      sx={{
                        fontFamily: "Alga, serif",
                        fontSize: {
                          xs: "15px",
                          sm: "17px",
                          md: "20px",
                        },
                        fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                        fontStyle: "normal",
                        color: TEXT_COLOR,
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        textAlign: "center",
                        mt: "10px !important",
                      }}
                    >
                      {snack.name}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: { xs: "11px", md: "12px" },
                        fontWeight: 300,
                        color: "#000000",
                        lineHeight: "100%",
                        mt: "4px !important",
                        textAlign: "center",
                      }}
                    >
                      ₹{snack.price}
                    </Typography>
                  </Paper>
                );
              })}
            </Box>

            <Button
              fullWidth
              onClick={() => router.push("/boxes")}
              endIcon={<KeyboardArrowRightIcon />}
              sx={{
                mt: { xs: "16px !important", md: "24px !important" },
                height: { xs: "44px", md: "52px" },
                borderRadius: "44px",
                border: "0.5px solid #550011",
                color: BURGUNDY,
                backgroundColor: "transparent",
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13px", md: "20px" },
                fontWeight: 400,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#FCE8EC",
                  borderColor: BURGUNDY,
                },
              }}
            >
              View All
            </Button>
          </Box>


        </Container>
      </Box>
    </>
  );
}
