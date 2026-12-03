"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/router";

import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Chip,
  IconButton,
  Collapse,
  Alert,
  CircularProgress,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";

import { useCart } from "@/context/CartContext";
import { productService } from "@/api/productService";
import { productBoxService } from "@/api/productBoxService";
import { cartService, findCartItemByReference } from "@/api/cartService";
import { getApiErrorMessage } from "@/api/authService";
import CartStatusSnackbar from "@/components/CartStatusSnackbar";
import CustomiseBoxDialog from "@/components/CustomiseBoxDialog";

const BURGUNDY = "#590018";
const DARK_BURGUNDY = "#4A000E";
const TEXT_COLOR = "#302327";

const DEFAULT_PRODUCT = {
  id: 1,
  name: "THE CELEBRATION BOX",
  price: 789,
  image: "/products/celebration-box.png",
  category: "Gift Boxes",
  type: "Non-Veg",
  description: "Truffles, baklava, biscotti, macarons and gilded almonds.",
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

const PRODUCT_INFO_ITEMS = [
  "Freshly prepared using premium ingredients.",
  "Shelf life: Best consumed within 24 hours.",
  "Storage: Keep refrigerated at 4°C or below.",
  "Packaging: Hygienically sealed gift box.",
];

const DELIVERY_INFO_ITEMS = [
  "Minimum order: 10 boxes per item.",
  "Advance ordering: 10 hours.",
  "Delivery cities: Hyderabad and Bengaluru.",
  "Delivery date and time: Subject to availability.",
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

function ProductHeader({ title, onBack }) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex !important",
        alignItems: "center !important",
        justifyContent: "flex-start !important",
        textAlign: "left !important",
        gap: "12px",
        mb: { xs: "20px !important", md: "28px !important" },
      }}
    >
      <Box
        component="button"
        onClick={onBack}
        aria-label="Go back"
        sx={{
          width: "36px",
          height: "26px",
          minWidth: "36px",
          border: "none",
          borderRadius: "20px",
          backgroundColor: BURGUNDY,
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: "16px",
          lineHeight: 1,
          transition: "background-color 0.25s ease, transform 0.2s ease",
          "&:hover": {
            backgroundColor: "#75001F",
            transform: "translateX(-2px)",
          },
        }}
      >
        ←
      </Box>

      <Typography
        sx={{
          fontFamily: "'Cormorant Garamond', serif !important",
          fontWeight: 400,
          fontSize: { xs: "18px", sm: "21px", md: "24px" },
          lineHeight: "100%",
          textTransform: "uppercase",
          textAlign: "left !important",
          color: TEXT_COLOR,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

function ProductGallery({
  images,
  fallbackImage,
  productName,
  selectedImage,
  onSelectImage,
}) {
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "5 / 4",
          overflow: "hidden",
          borderRadius: "24px",
          backgroundColor: "#FFFFFF",
          border: "1px solid #F0D9DD",
          boxShadow: "0px 14px 34px rgba(89, 0, 24, 0.08)",
        }}
      >
        <Chip
          label="Best Seller"
          sx={{
            position: "absolute",
            top: { xs: "14px", md: "18px" },
            left: { xs: "14px", md: "18px" },
            zIndex: 2,
            height: { xs: "32px", md: "36px" },
            px: "14px !important",
            borderRadius: "44px",
            background:
              "linear-gradient(96.09deg, #80001A 8.82%, #E29C53 101.65%)",
            color: "#FFFFFF",
            fontFamily: "Delight, sans-serif",
            fontSize: { xs: "11px", md: "12.5px" },
            fontWeight: 400,
            lineHeight: "100%",
            boxShadow: "0 4px 12px rgba(128, 0, 26, 0.25)",
            "& .MuiChip-label": {
              padding: 0,
              color: "#FFFFFF",
            },
          }}
        />

        <Box
          component="img"
          src={images[selectedImage] || fallbackImage}
          alt={productName}
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
          sx={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            "&:hover": {
              transform: "scale(1.04)",
            },
          }}
        />
      </Box>

      <Box
        sx={{
          display: "grid !important",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr)) !important",
          gap: { xs: "10px", md: "14px" },
          mt: { xs: "12px !important", md: "16px !important" },
        }}
      >
        {images.map((image, index) => {
          const isSelected = selectedImage === index;
          return (
            <Box
              key={image + index}
              onClick={() => onSelectImage(index)}
              sx={{
                width: "100%",
                aspectRatio: "4 / 3",
                boxSizing: "border-box",
                borderRadius: "18px",
                overflow: "hidden",
                backgroundColor: "#FFFFFF",
                border: isSelected
                  ? "2px solid #590018"
                  : "1px solid #EBD9DC",
                boxShadow: isSelected
                  ? "0 6px 16px rgba(89, 0, 24, 0.14)"
                  : "none",
                cursor: "pointer",
                transition: "all 0.25s ease",
                "&:hover": {
                  borderColor: BURGUNDY,
                  transform: "translateY(-2px)",
                },
              }}
            >
              <Box
                component="img"
                src={image}
                alt={`${productName} view ${index + 1}`}
                onError={(event) => {
                  event.currentTarget.src = fallbackImage;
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
          );
        })}
      </Box>
    </Box>
  );
}

function DietaryBadge({ type = "Non-Veg" }) {
  const isVeg = type.toLowerCase() === "veg";
  const accent = isVeg ? "#1E8E3E" : "#D10000";
  const bg = isVeg ? "#DCF6E4" : "#FFD1DC";

  return (
    <Box
      sx={{
        display: "inline-flex !important",
        alignItems: "center !important",
        justifyContent: "center !important",
        alignSelf: "flex-start !important",
        gap: "8px",
        height: "34px",
        backgroundColor: bg,
        borderRadius: "44px",
        px: "14px !important",
        width: "fit-content",
      }}
    >
      <Box
        sx={{
          width: "14px",
          height: "14px",
          border: `1.4px solid ${accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {isVeg ? (
          <Box
            sx={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              backgroundColor: accent,
            }}
          />
        ) : (
          <Box
            sx={{
              width: 0,
              height: 0,
              borderLeft: "4px solid transparent",
              borderRight: "4px solid transparent",
              borderBottom: `7px solid ${accent}`,
            }}
          />
        )}
      </Box>

      <Typography
        sx={{
          fontFamily: "Delight, sans-serif",
          fontSize: "12.5px",
          fontWeight: 400,
          color: "#241719",
          lineHeight: 1,
        }}
      >
        {isVeg ? "Veg" : "Non-Veg"}
      </Typography>
    </Box>
  );
}

function InfoAccordion({ title, items, open, onToggle }) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        boxSizing: "border-box",
        p: {
          xs: "16px 20px !important",
          md: "20px 24px !important",
        },
        borderRadius: "20px",
        backgroundColor: open ? "#4F1524" : "#FFFFFF",
        border: open ? "1px solid #4F1524" : "1px solid #E5CFD3",
        color: open ? "#FFFFFF" : "#160D0E",
        textAlign: "left !important",
        transition: "background-color 0.25s ease, border-color 0.25s ease",
      }}
    >
      <Box
        onClick={onToggle}
        sx={{
          display: "flex !important",
          alignItems: "center !important",
          justifyContent: "space-between !important",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond', serif !important",
            fontSize: { xs: "16px", md: "18px" },
            fontWeight: 400,
            color: open ? "#FFFFFF" : "#160D0E",
            lineHeight: 1,
            textAlign: "left !important",
          }}
        >
          {title}
        </Typography>

        <IconButton
          size="small"
          sx={{
            color: open ? "#FFFFFF" : "#160D0E",
            p: 0,
          }}
        >
          {open ? (
            <RemoveIcon sx={{ fontSize: "18px" }} />
          ) : (
            <AddIcon sx={{ fontSize: "18px" }} />
          )}
        </IconButton>
      </Box>

      <Collapse in={open} timeout="auto">
        <Box
          sx={{
            display: "flex !important",
            flexDirection: "column !important",
            alignItems: "flex-start !important",
            gap: "12px",
            mt: "16px !important",
          }}
        >
          {items.map((text) => (
            <Box
              key={text}
              sx={{
                display: "flex !important",
                alignItems: "center !important",
                gap: "12px",
              }}
            >
              <Box
                sx={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  border: "2.5px solid #FFA1B4",
                  backgroundColor: "transparent",
                  flexShrink: 0,
                }}
              />

              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { xs: "12.5px", md: "14px" },
                  fontWeight: 300,
                  color: "#F7E8EB",
                  lineHeight: "135%",
                  textAlign: "left !important",
                }}
              >
                {text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Collapse>
    </Paper>
  );
}

function ProductDetails({
  productName,
  productType,
  productDescription,
  productPrice,
  quantity,
  onDecrement,
  onIncrement,
  isAdded,
  cartSubmitting = false,
  onAddToCart,
  onCustomise,
  productInfoOpen,
  onToggleProductInfo,
  deliveryOpen,
  onToggleDelivery,
}) {
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        display: "flex !important",
        flexDirection: "column !important",
        alignItems: "flex-start !important",
        textAlign: "left !important",
      }}
    >
      <DietaryBadge type={productType} />

      <Typography
        component="h1"
        sx={{
          width: "100%",
          fontFamily: "'Cormorant Garamond', serif !important",
          fontSize: { xs: "24px", sm: "28px", md: "32px" },
          fontWeight: 400,
          color: TEXT_COLOR,
          lineHeight: "110%",
          textTransform: "uppercase",
          textAlign: "left !important",
          mt: "14px !important",
        }}
      >
        {productName}
      </Typography>

      <Typography
        sx={{
          width: "100%",
          fontFamily: "'Source Serif 4', serif !important",
          fontSize: { xs: "13px", md: "14.5px" },
          fontWeight: 300,
          color: "#000000",
          lineHeight: "150%",
          textAlign: "left !important",
          mt: "10px !important",
        }}
      >
        {productDescription}
      </Typography>

      <Box
        sx={{
          width: "100%",
          display: "flex !important",
          alignItems: "center !important",
          justifyContent: "space-between !important",
          flexWrap: "wrap",
          gap: "12px",
          mt: "22px !important",
        }}
      >
        <Box sx={{ display: "inline-flex", alignItems: "baseline", gap: "5px" }}>
          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: { xs: "24px", md: "28px" },
              fontWeight: 600,
              color: "#000000",
              lineHeight: 1,
            }}
          >
            ₹{productPrice}
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: { xs: "13px", md: "15px" },
              fontWeight: 300,
              color: "#160D0E",
              lineHeight: 1,
            }}
          >
            / Pack
          </Typography>
        </Box>

        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            height: "34px",
            px: "14px !important",
            borderRadius: "44px",
            border: "0.5px solid #780018",
            backgroundColor: "rgba(255, 255, 255, 0.6)",
          }}
        >
          <Box
            sx={{
              width: "14px",
              height: "14px",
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
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                backgroundColor: DARK_BURGUNDY,
              }}
            />
          </Box>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: "12px",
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
          borderTop: "0.5px solid #FFA1B4",
          my: "24px !important",
        }}
      />

      <Box
        sx={{
          display: "flex !important",
          alignItems: "center !important",
          justifyContent: "space-between !important",
          alignSelf: "flex-start !important",
          width: "144px",
          height: "44px",
          border: "1px solid #E5D4D7",
          borderRadius: "44px",
          backgroundColor: "#FFFFFF",
          px: "10px !important",
        }}
      >
        <IconButton
          size="small"
          onClick={onDecrement}
          disabled={quantity <= 10}
          sx={{
            width: "28px",
            height: "28px",
            color: BURGUNDY,
            "&.Mui-disabled": {
              color: "#C5B5B8",
              cursor: "not-allowed",
            },
          }}
        >
          <RemoveIcon sx={{ fontSize: "17px" }} />
        </IconButton>

        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontSize: "15px",
            fontWeight: 500,
            minWidth: "24px",
            textAlign: "center",
            color: BURGUNDY,
          }}
        >
          {quantity}
        </Typography>

        <IconButton
          size="small"
          onClick={onIncrement}

          sx={{
            width: "28px",
            height: "28px",
            color: BURGUNDY,
            "&.Mui-disabled": {
              color: "#C5B5B8",
              cursor: "not-allowed",
            },
          }}
        >
          <AddIcon sx={{ fontSize: "17px" }} />
        </IconButton>
      </Box>

      <Box
        sx={{
          width: "100%",
          display: "grid !important",
          gridTemplateColumns: "1fr 1fr !important",
          gap: "12px",
          mt: "16px !important",
        }}
      >
        <Button
          fullWidth
          disabled={cartSubmitting}
          onClick={onAddToCart}
          startIcon={
            cartSubmitting ? null : isAdded ? (
              <CheckCircleOutlineIcon sx={{ fontSize: "17px !important" }} />
            ) : (
              <ShoppingCartOutlinedIcon sx={{ fontSize: "17px !important" }} />
            )
          }
          sx={{
            width: "100%",
            height: { xs: "44px", md: "46px" },
            borderRadius: "44px",
            backgroundColor: isAdded ? "#287A43" : BURGUNDY,
            color: "#FFFFFF",
            fontFamily: "'Cormorant Garamond', serif !important",
            fontSize: { xs: "13px", md: "15px" },
            fontWeight: 400,
            lineHeight: "100%",
            textTransform: "none",
            whiteSpace: "nowrap",
            px: "16px !important",
            boxShadow: "0 4px 14px rgba(89, 0, 24, 0.18)",
            transition: "all 0.25s ease",
            "&:hover": {
              backgroundColor: isAdded ? "#216638" : "#75001F",
              transform: "translateY(-1px)",
            },
          }}
        >
          {cartSubmitting ? (
            <CircularProgress size={18} sx={{ color: "#FFFFFF" }} />
          ) : isAdded ? (
            "Added to Cart"
          ) : (
            "Add To Cart"
          )}
        </Button>

        <Button
          fullWidth
          onClick={onCustomise}
          variant="outlined"
          sx={{
            width: "100%",
            height: { xs: "44px", md: "46px" },
            borderRadius: "44px",
            border: "1px solid #590018 !important",
            color: "#590018 !important",
            backgroundColor: "#FFFFFF",
            fontFamily: "'Cormorant Garamond', serif !important",
            fontSize: { xs: "13px", md: "15px" },
            fontWeight: 400,
            lineHeight: "100%",
            textTransform: "none",
            whiteSpace: "nowrap",
            px: "16px !important",
            transition: "all 0.25s ease",
            "&:hover": {
              backgroundColor: "#590018 !important",
              color: "#FFFFFF !important",
              transform: "translateY(-1px)",
            },
          }}
        >
          Customise
        </Button>
      </Box>

      <Box
        sx={{
          width: "100%",
          display: "flex !important",
          flexDirection: "column !important",
          gap: "12px",
          mt: "20px !important",
        }}
      >
        <InfoAccordion
          title="Product Information"
          items={PRODUCT_INFO_ITEMS}
          open={productInfoOpen}
          onToggle={() => {
            if (!productInfoOpen && deliveryOpen) {
              onToggleDelivery();
            }
            onToggleProductInfo();
          }}
        />

        <InfoAccordion
          title="Delivery Information"
          items={DELIVERY_INFO_ITEMS}
          open={deliveryOpen}
          onToggle={() => {
            if (!deliveryOpen && productInfoOpen) {
              onToggleProductInfo();
            }
            onToggleDelivery();
          }}
        />
      </Box>
    </Box>
  );
}

function SnackCard({
  snack,
  selectable = false,
  selected = false,
  adding = false,
  onClick,
  onAddClick,
}) {
  return (
    <Paper
      elevation={0}
      onClick={onClick}
      sx={{
        position: "relative",
        width: "100%",
        height: "auto !important",
        minHeight: "unset !important",
        pt: "0px !important",
        pb: "16px !important",
        pl: "0px !important",
        pr: "0px !important",
        borderRadius: "22px",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        border: selected ? `1.5px solid ${BURGUNDY}` : "1px solid #F0E2E4",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        textAlign: "center",
        cursor: onClick ? "pointer" : "default",
        transition:
          "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: selectable || onClick ? BURGUNDY : "#E4C4CA",
          boxShadow: "0px 10px 24px rgba(89, 0, 24, 0.08)",
        },
      }}
    >
      {selectable && (
        <IconButton
          size="small"
          disabled={adding}
          aria-label={`Add ${snack.name} to cart`}
          onClick={(event) => {
            event.stopPropagation();
            if (onAddClick) {
              onAddClick(snack);
            } else if (onClick) {
              onClick(snack);
            }
          }}
          sx={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "28px",
            height: "28px",
            padding: 0,
            borderRadius: "50%",
            backgroundColor: selected ? "#287A43" : BURGUNDY,
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.18)",
            "&:hover": {
              backgroundColor: selected ? "#216638" : "#75001F",
            },
            "&.Mui-disabled": {
              backgroundColor: BURGUNDY,
              color: "#FFFFFF",
              opacity: 0.85,
            },
          }}
        >
          {adding ? (
            <CircularProgress size={13} sx={{ color: "#FFFFFF" }} />
          ) : selected ? (
            <CheckCircleOutlineIcon sx={{ fontSize: "15px" }} />
          ) : (
            <AddIcon sx={{ fontSize: "15px" }} />
          )}
        </IconButton>
      )}

      <Box
        component="img"
        src={snack.image}
        alt={snack.name}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/kids.svg";
        }}
        sx={{
          width: "100%",
          height: { xs: "155px", sm: "185px", md: "220px" },
          minHeight: { xs: "155px", sm: "185px", md: "220px" },
          objectFit: "cover",
          borderTopLeftRadius: "21px",
          borderTopRightRadius: "21px",
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          display: "block",
          flexShrink: 0,
        }}
      />

      <Typography
        sx={{
          fontFamily: "'Cormorant Garamond', serif !important",
          fontSize: { xs: "14px", md: "16px" },
          fontWeight: 400,
          color: TEXT_COLOR,
          lineHeight: "115%",
          textAlign: "center",
          mt: "14px !important",
          px: "10px !important",
          maxWidth: "100%",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {snack.name}
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Source Serif 4', serif !important",
          fontSize: { xs: "12px", md: "13px" },
          fontWeight: 400,
          color: "#5A4D50",
          lineHeight: "100%",
          mt: "6px !important",
        }}
      >
        ₹{snack.price}
      </Typography>
    </Paper>
  );
}

function SnackSection({
  title,
  items,
  selectable = false,
  selectedIds = [],
  addingId = null,
  onSelectItem,
  onAddItem,
  actionButton,
}) {
  return (
    <Box
      sx={{
        width: "100%",
        textAlign: "left !important",
        mt: { xs: "36px !important", md: "56px !important" },
      }}
    >
      <Typography
        component="h2"
        sx={{
          fontFamily: "'Cormorant Garamond', serif !important",
          fontSize: { xs: "20px", sm: "24px", md: "26px" },
          fontWeight: 400,
          color: TEXT_COLOR,
          lineHeight: "110%",
          textTransform: "uppercase",
          textAlign: "left !important",
          mb: { xs: "14px !important", md: "20px !important" },
        }}
      >
        {title}
      </Typography>

      <Box
        sx={{
          width: "100%",
          display: "grid !important",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr)) !important",
            sm: "repeat(3, minmax(0, 1fr)) !important",
            md: "repeat(5, minmax(0, 1fr)) !important",
          },
          alignItems: "start",
          gap: { xs: "12px", md: "16px" },
        }}
      >
        {items.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            selectable={selectable}
            selected={selectedIds.includes(snack.id)}
            adding={addingId === snack.id}
            onClick={onSelectItem ? () => onSelectItem(snack) : undefined}
            onAddClick={onAddItem}
          />
        ))}
      </Box>

      {actionButton}
    </Box>
  );
}

export default function ProductPage() {
  const router = useRouter();
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();

  const storedJson = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const [quantity, setQuantity] = useState(10);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [selectedSnacks, setSelectedSnacks] = useState([]);
  const [productInfoOpen, setProductInfoOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(true);
  const [fetchedProduct, setFetchedProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [relatedBoxes, setRelatedBoxes] = useState(null);
  const [addingRelatedId, setAddingRelatedId] = useState(null);
  const [cartItemId, setCartItemId] = useState(null);
  const [cartSubmitting, setCartSubmitting] = useState(false);
  const [customiseOpen, setCustomiseOpen] = useState(false);
  const [customizedBox, setCustomizedBox] = useState(null);
  const [cartPopup, setCartPopup] = useState({
    open: false,
    type: "success",
    message: "",
    requiresLogin: false,
  });

  const qtyUpdateTimerRef = useRef(null);
  const qtyUpdateSeqRef = useRef(0);
  const addedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (qtyUpdateTimerRef.current) clearTimeout(qtyUpdateTimerRef.current);
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const storedProduct = useMemo(() => {
    if (storedJson) {
      try {
        const parsed = JSON.parse(storedJson);
        if (parsed && (parsed.name || parsed.title || parsed.id)) {
          return parsed;
        }
      } catch (error) {
        console.error("Error reading selected product:", error);
      }
    }
    return null;
  }, [storedJson]);

  const routeId = Array.isArray(router.query.id)
    ? router.query.id[0]
    : router.query.id;
  const routeSource = Array.isArray(router.query.source)
    ? router.query.source[0]
    : router.query.source;
  const routeCategory = Array.isArray(router.query.category)
    ? router.query.category[0]
    : router.query.category;

  const targetId = routeId || storedProduct?.id || null;
  const targetSource = routeSource || storedProduct?.source || undefined;

  useEffect(() => {
    if (!router.isReady || !targetId) return;

    let active = true;
    const controller = new AbortController();

    queueMicrotask(() => {
      if (!active) return;
      setLoadingProduct(true);
      setFetchError("");
      setCustomizedBox(null);
      setCustomiseOpen(false);
    });

    productService
      .getProductDetailsById(targetId, targetSource, {
        signal: controller.signal,
      })
      .then((data) => {
        if (!active || !data) return;
        setFetchedProduct(data);
        setSelectedImage(0);
      })
      .catch((err) => {
        if (
          !active ||
          err?.name === "CanceledError" ||
          err?.code === "ERR_CANCELED"
        ) {
          return;
        }
        setFetchError(
          getApiErrorMessage(err, "Unable to load product details.")
        );
      })
      .finally(() => {
        if (active) {
          setLoadingProduct(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [router.isReady, targetId, targetSource]);

  useEffect(() => {
    if (!router.isReady || !targetId) {
      return;
    }

    let active = true;
    const controller = new AbortController();

    cartService
      .getCart({ signal: controller.signal })
      .then((cartData) => {
        if (!active) return;
        const existing = findCartItemByReference(cartData, targetId);
        if (existing?.id) {
          setCartItemId(existing.id);
          const existingQty = Number(existing.quantity);
          if (Number.isFinite(existingQty) && existingQty >= 1) {
            setQuantity(existingQty);
          }
        } else {
          setCartItemId(null);
        }
      })
      .catch(() => {
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [router.isReady, targetId]);

  const product = useMemo(() => {
    if (
      fetchedProduct &&
      (!routeId || String(fetchedProduct.id) === String(routeId))
    ) {
      return { ...DEFAULT_PRODUCT, ...fetchedProduct };
    }
    if (
      storedProduct &&
      (!routeId || String(storedProduct.id) === String(routeId))
    ) {
      return { ...DEFAULT_PRODUCT, ...storedProduct };
    }
    return DEFAULT_PRODUCT;
  }, [fetchedProduct, storedProduct, routeId]);

  const productName = product.name || product.title || DEFAULT_PRODUCT.name;
  const productPrice = customizedBox
    ? customizedBox.total_price
    : (product.price ?? DEFAULT_PRODUCT.price);
  const productImage = product.image || DEFAULT_PRODUCT.image;
  const productDescription =
    product.description || DEFAULT_PRODUCT.description;

  const relatedCategory = useMemo(() => {
    if (routeCategory) return routeCategory;
    if (storedProduct?.categorySlug) return storedProduct.categorySlug;
    if (typeof product.category === "string" && product.category.trim()) {
      return product.category.trim();
    }
    if (product.category && typeof product.category === "object") {
      return product.category.slug || product.category.name || "";
    }
    return "";
  }, [routeCategory, storedProduct?.categorySlug, product.category]);

  const relatedCategoryId =
    product.category_id || storedProduct?.category_id || "";

  useEffect(() => {
    if (!router.isReady) return;
    if (!relatedCategory && !relatedCategoryId) return;

    let active = true;
    const controller = new AbortController();
    const savedCity =
      typeof window !== "undefined"
        ? localStorage.getItem("bixzo_selected_city")?.trim() || ""
        : "";

    const params = {
      page: 1,
      limit: 6,
    };
    if (relatedCategory) {
      params.category = relatedCategory;
    } else if (relatedCategoryId) {
      params.category_id = relatedCategoryId;
    }
    if (savedCity) {
      params.city = savedCity;
    }

    productBoxService
      .getProductBoxes(params, { signal: controller.signal })
      .then((res) => {
        if (!active) return;
        const others = (res.items || [])
          .filter((item) => String(item.id) !== String(targetId || ""))
          .slice(0, 5);
        setRelatedBoxes(others);
      })
      .catch((err) => {
        if (
          !active ||
          err?.name === "CanceledError" ||
          err?.code === "ERR_CANCELED"
        ) {
          return;
        }
        setRelatedBoxes([]);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [router.isReady, relatedCategory, relatedCategoryId, targetId]);

  const handleClosePopup = (_, reason) => {
    if (reason === "clickaway") return;
    setCartPopup((prev) => ({ ...prev, open: false }));
  };

  const syncLocalCart = (nextQty) => {
    if (nextQty <= 0) {
      removeFromCart(product.id);
      return;
    }
    const existingLocal = cartItems.find(
      (item) =>
        item.id === product.id ||
        (item.reference_id && item.reference_id === product.id)
    );
    if (existingLocal) {
      updateQuantity(product.id, nextQty);
    } else {
      addToCart(
        {
          id: product.id,
          title: productName,
          name: productName,
          price: productPrice,
          image: productImage,
          category: product.category || "Snacks",
          type: product.type || "Non-Veg",
        },
        nextQty
      );
    }
  };

  const handleAddToCart = async () => {
    if (cartSubmitting) return false;

    const safeQty = Math.min(50, Math.max(1, Number(quantity) || 1));

    try {
      setCartSubmitting(true);

      if (cartItemId) {
        await cartService.updateCartItem(cartItemId, safeQty);
        syncLocalCart(safeQty);
        setCartPopup({
          open: true,
          type: "success",
          message: "Updated to cart",
          requiresLogin: false,
        });
      } else {
        const res = await cartService.addCartItem({
          item_type: product.item_type || "BIXZO_PRODUCT",
          reference_id: product.id,
          quantity: safeQty,
        });

        let resolvedItem = findCartItemByReference(res, product.id);
        if (!resolvedItem?.id) {
          const directId = res?.data?.id ?? res?.id;
          if (directId) {
            resolvedItem = { id: directId };
          } else {
            try {
              const latestCart = await cartService.getCart();
              resolvedItem = findCartItemByReference(latestCart, product.id);
            } catch {
            }
          }
        }

        if (resolvedItem?.id) {
          setCartItemId(resolvedItem.id);
        }

        syncLocalCart(safeQty);
        setIsAdded(true);
        if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
        addedTimerRef.current = setTimeout(() => setIsAdded(false), 2500);

        setCartPopup({
          open: true,
          type: "success",
          message: "Added to cart",
          requiresLogin: false,
        });
      }

      return true;
    } catch (err) {
      setCartPopup({
        open: true,
        type: "error",
        message: getApiErrorMessage(err, "Failed to update cart."),
        requiresLogin: err?.response?.status === 401,
      });
      return false;
    } finally {
      setCartSubmitting(false);
    }
  };

  const scheduleCartQuantitySync = (nextQty) => {
    if (!cartItemId) return;

    if (qtyUpdateTimerRef.current) {
      clearTimeout(qtyUpdateTimerRef.current);
    }

    const activeItemId = cartItemId;
    const seq = ++qtyUpdateSeqRef.current;

    qtyUpdateTimerRef.current = setTimeout(async () => {
      try {
        if (nextQty <= 0) {
          await cartService.removeCartItem(activeItemId);
          if (seq !== qtyUpdateSeqRef.current) return;
          setCartItemId(null);
          setQuantity(1);
          syncLocalCart(0);
          setCartPopup({
            open: true,
            type: "success",
            message: "Updated to cart",
            requiresLogin: false,
          });
        } else {
          await cartService.updateCartItem(activeItemId, nextQty);
          if (seq !== qtyUpdateSeqRef.current) return;
          syncLocalCart(nextQty);
          setCartPopup({
            open: true,
            type: "success",
            message: "Updated to cart",
            requiresLogin: false,
          });
        }
      } catch (err) {
        if (seq !== qtyUpdateSeqRef.current) return;
        setCartPopup({
          open: true,
          type: "error",
          message: getApiErrorMessage(err, "Failed to update cart quantity."),
          requiresLogin: err?.response?.status === 401,
        });
      }
    }, 250);
  };

  const handleDecrement = () => {
    const minAllowed = cartItemId ? 0 : 1;
    const nextQty = Math.max(minAllowed, quantity - 1);
    if (nextQty === quantity) return;

    if (nextQty > 0) {
      setQuantity(nextQty);
    }
    scheduleCartQuantitySync(nextQty);
  };
  const onDecrement = () => {
    setQuantity((prev) => Math.max(10, prev - 1));
  };
  const handleIncrement = () => {
    const nextQty = Math.min(50, quantity + 1);
    if (nextQty === quantity) return;
    setQuantity(nextQty);
    scheduleCartQuantitySync(nextQty);
  };

  // const handleIncrement = () => {
  //   setQuantity((prev) => Math.min(10, prev + 1));
  // };


  const handleOpenCustomise = () => {
    setCustomiseOpen(true);
  };

  const handleViewAll = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else if (relatedCategory) {
      router.push(`/boxes/${encodeURIComponent(relatedCategory.toLowerCase())}`);
    } else {
      router.push("/boxes");
    }
  };

  const handleAddRecommendedToCart = async (box) => {
    if (addingRelatedId === box.id) return;

    try {
      setAddingRelatedId(box.id);

      await cartService.addCartItem({
        item_type: box.item_type || "BIXZO_PRODUCT",
        reference_id: box.id,
        quantity: 1,
      });

      const existingLocal = cartItems.find(
        (item) =>
          item.id === box.id ||
          (item.reference_id && item.reference_id === box.id)
      );
      if (existingLocal) {
        updateQuantity(box.id, (existingLocal.quantity || 1) + 1);
      } else {
        addToCart(
          {
            id: box.id,
            title: box.name,
            name: box.name,
            price: box.price,
            image: box.image,
            category: box.category || relatedCategory || "Snacks",
            type: box.type || "Veg",
          },
          1
        );
      }

      setSelectedSnacks((prev) =>
        prev.includes(box.id) ? prev : [...prev, box.id]
      );

      setCartPopup({
        open: true,
        type: "success",
        message: "Added to cart",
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
      setAddingRelatedId(null);
    }
  };

  const handleOpenRecommendedBox = (box) => {
    if (typeof window !== "undefined") {
      const selected = {
        ...box,
        source: "box",
        categorySlug: relatedCategory || box.category || "",
      };
      localStorage.setItem("selectedProduct", JSON.stringify(selected));
      sessionStorage.setItem("selectedProduct", JSON.stringify(selected));
    }
    const categoryQuery = relatedCategory
      ? `&category=${encodeURIComponent(relatedCategory)}`
      : "";
    router.push(`/Product/${encodeURIComponent(box.id)}?source=box${categoryQuery}`);
  };

  const insideBox = useMemo(() => {
    if (customizedBox && Array.isArray(customizedBox.items)) {
      return customizedBox.items.map((item) => ({
        id: item.product_id || item.id,
        name: item.name,
        price: item.unit_price,
        image: item.image,
        quantity: item.quantity,
      }));
    }
    return Array.isArray(product.boxItems) && product.boxItems.length > 0
      ? product.boxItems
      : SNACK_IMAGES.slice(0, 5);
  }, [customizedBox, product.boxItems]);
  const recommendedSnacks =
    relatedBoxes !== null ? relatedBoxes : SNACK_IMAGES.slice(3, 8);

  const apiImages = Array.isArray(product.images)
    ? product.images.filter(Boolean)
    : [];
  const productImages =
    apiImages.length >= 2
      ? apiImages.slice(0, 3)
      : [
        productImage,
        ...BOX_THUMBNAILS.filter((image) => image !== productImage),
      ].slice(0, 3);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flow-root",
        background: "#FDF6F0",
        textAlign: "left !important",
        py: { xs: "16px !important", md: "28px !important" },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          width: "100%",
          maxWidth: "none",
          mx: "auto !important",
          boxSizing: "border-box",
          textAlign: "left !important",
          px: {
            xs: "16px !important",
            sm: "24px !important",
            md: "32px !important",
          },
          mt: {
            xs: "70px !important",
            md: "100px !important",
          },
          pb: "40px !important",
        }}
      >
        {/* Centered 1200px wrapper for ProductHeader + ProductGallery + ProductDetails */}
        <Box
          sx={{
            width: "100%",
            // maxWidth: "1200px",
            mx: "auto !important",
          }}
        >
          <ProductHeader title={productName} onBack={() => router.back()} />

          {loadingProduct && !fetchedProduct && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <CircularProgress size={18} sx={{ color: BURGUNDY }} />
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "13px",
                  color: "#5A4D50",
                }}
              >
                Loading product details...
              </Typography>
            </Box>
          )}

          {fetchError && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              {fetchError}
            </Alert>
          )}

          <Box
            sx={{
              width: "100%",
              display: "grid !important",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr) !important",
                md: "repeat(2, minmax(0, 1fr)) !important",
              },
              gap: {
                xs: "24px",
                md: "40px",
              },
              alignItems: "start !important",
              justifyItems: "stretch !important",
            }}
          >
            <ProductGallery
              images={productImages}
              fallbackImage={productImage}
              productName={productName}
              selectedImage={selectedImage}
              onSelectImage={setSelectedImage}
            />

            <ProductDetails
              productName={productName}
              productType={product.type}
              productDescription={productDescription}
              productPrice={productPrice}
              quantity={quantity}
              onDecrement={handleDecrement}
              onIncrement={handleIncrement}
              isAdded={isAdded}
              cartSubmitting={cartSubmitting}
              onAddToCart={handleAddToCart}
              onCustomise={handleOpenCustomise}
              productInfoOpen={productInfoOpen}
              onToggleProductInfo={() => setProductInfoOpen((prev) => !prev)}
              deliveryOpen={deliveryOpen}
              onToggleDelivery={() => setDeliveryOpen((prev) => !prev)}
            />
          </Box>
        </Box>

        {/* Full 100% width sections */}
        <SnackSection title="What’s inside the box!" items={insideBox} />

        {recommendedSnacks.length > 0 && (
          <SnackSection
            title="YOU MIGHT ALSO LIKE"
            items={recommendedSnacks}
            selectable
            selectedIds={selectedSnacks}
            addingId={addingRelatedId}
            onSelectItem={handleOpenRecommendedBox}
            onAddItem={handleAddRecommendedToCart}
            actionButton={
              <Box
                sx={{
                  display: "flex !important",
                  justifyContent: "center !important",
                  mt: "24px !important",
                }}
              >
                <Button
                  onClick={handleViewAll}
                  sx={{
                    width: "100%",
                    maxWidth: "100%",
                    height: "44px",
                    borderRadius: "44px",
                    border: "1px solid #590018 !important",
                    color: `${BURGUNDY} !important`,
                    backgroundColor: "transparent",
                    fontFamily: "Delight, sans-serif",
                    fontSize: "14px",
                    fontWeight: 400,
                    textTransform: "none",
                    transition: "all 0.25s ease",
                    "&:hover": {
                      backgroundColor: `${BURGUNDY} !important`,
                      color: "#FFFFFF !important",
                    },
                  }}
                >
                  View All
                </Button>
              </Box>
            }
          />
        )}
      </Container>

      <CustomiseBoxDialog
        open={customiseOpen}
        onClose={() => setCustomiseOpen(false)}
        boxId={targetId || product.id}
        productName={productName}
        onCustomizedBoxChange={setCustomizedBox}
      />

      <CartStatusSnackbar
        popup={cartPopup}
        onClose={handleClosePopup}
        fallbackRedirect="/Product"
      />
    </Box>
  );
}