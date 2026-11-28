"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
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
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";

import { useCart } from "@/context/CartContext";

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
  if (typeof window === "undefined") return () => {};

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

/* -------------------------------------------------------
1. HEADER / BREADCRUMB
------------------------------------------------------- */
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

/* -------------------------------------------------------
2. LEFT GALLERY (MAIN SQUARE IMAGE + THUMBNAILS)
------------------------------------------------------- */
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
      {/* Main Showcase (80% height proportion for both background & image) */}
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

      {/* Thumbnails Strip */}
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

/* -------------------------------------------------------
3. DIETARY BADGE (VEG / NON-VEG)
------------------------------------------------------- */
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

/* -------------------------------------------------------
4. EXPANDABLE INFO ACCORDION CARD
------------------------------------------------------- */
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

/* -------------------------------------------------------
5. RIGHT COLUMN: PRODUCT DETAILS & ACTIONS
------------------------------------------------------- */
function ProductDetails({
  productName,
  productType,
  productDescription,
  productPrice,
  quantity,
  onDecrement,
  onIncrement,
  isAdded,
  onAddToCart,
  onGoToCart,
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
          color: "#3A2E31",
          lineHeight: "150%",
          textAlign: "left !important",
          mt: "10px !important",
        }}
      >
        {productDescription}
      </Typography>

      {/* Price & Minimum Order Row */}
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

      {/* Subtle Divider */}
      <Box
        sx={{
          width: "100%",
          borderTop: "0.5px solid #FFA1B4",
          my: "24px !important",
        }}
      />

      {/* Compact Quantity Stepper */}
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
          sx={{ width: "28px", height: "28px", color: BURGUNDY }}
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
          sx={{ width: "28px", height: "28px", color: BURGUNDY }}
        >
          <AddIcon sx={{ fontSize: "17px" }} />
        </IconButton>
      </Box>

      {/* EQUAL-WIDTH COMPACT ACTION BUTTONS */}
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
          onClick={onAddToCart}
          startIcon={
            isAdded ? (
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
          {isAdded ? "Added to Cart" : "Add To Cart"}
        </Button>

        <Button
          fullWidth
          onClick={onGoToCart}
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
          Go To Cart
        </Button>
      </Box>

      {/* Accordions */}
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
          onToggle={onToggleProductInfo}
        />

        <InfoAccordion
          title="Delivery Information"
          items={DELIVERY_INFO_ITEMS}
          open={deliveryOpen}
          onToggle={onToggleDelivery}
        />
      </Box>
    </Box>
  );
}

/* -------------------------------------------------------
6. SNACK ITEM CARD & GRID SECTION
------------------------------------------------------- */
function SnackCard({ snack, selectable = false, selected = false, onClick }) {
  return (
    <Paper
      elevation={0}
      onClick={onClick}
      sx={{
        position: "relative",
        width: "100%",
        pt: "0px !important",
        pb: "12px !important",
        pl: "0px !important",
        pr: "0px !important",
        borderRadius: "22px",
        backgroundColor: "#FFFFFF",
        border: selected ? `1.5px solid ${BURGUNDY}` : "1px solid #F0E2E4",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        cursor: selectable ? "pointer" : "default",
        transition:
          "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: selectable ? BURGUNDY : "#E4C4CA",
          boxShadow: "0px 10px 24px rgba(89, 0, 24, 0.08)",
        },
      }}
    >
      {selectable && (
        <Box
          sx={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            backgroundColor: selected ? "#287A43" : BURGUNDY,
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.18)",
          }}
        >
          {selected ? (
            <CheckCircleOutlineIcon sx={{ fontSize: "15px" }} />
          ) : (
            <AddIcon sx={{ fontSize: "15px" }} />
          )}
        </Box>
      )}

      <Box
        component="img"
        src={snack.image}
        alt={snack.name}
        loading="lazy"
        sx={{
          width: "100%",
          height: { xs: "115px", sm: "130px", md: "145px" },
          objectFit: "cover",
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          display: "block",
          flexShrink: 0,
        }}
      />

      <Typography
        sx={{
          fontFamily: "'Cormorant Garamond', serif !important",
          fontSize: { xs: "13.5px", md: "15px" },
          fontWeight: 400,
          color: TEXT_COLOR,
          lineHeight: "115%",
          textAlign: "center",
          mt: "12px !important",
        }}
      >
        {snack.name}
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Source Serif 4', serif !important",
          fontSize: { xs: "11.5px", md: "12.5px" },
          fontWeight: 400,
          color: "#5A4D50",
          lineHeight: "100%",
          mt: "5px !important",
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
  onSelectItem,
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
          gap: { xs: "12px", md: "16px" },
        }}
      >
        {items.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            selectable={selectable}
            selected={selectedIds.includes(snack.id)}
            onClick={selectable ? () => onSelectItem(snack) : undefined}
          />
        ))}
      </Box>

      {actionButton}
    </Box>
  );
}

/* -------------------------------------------------------
   MAIN PAGE COMPONENT
------------------------------------------------------- */
export default function ProductPage() {
  const router = useRouter();
  const { addToCart } = useCart();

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

  const product = useMemo(() => {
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
  }, [storedJson]);

  const productName = product.name || product.title || DEFAULT_PRODUCT.name;
  const productPrice = product.price || DEFAULT_PRODUCT.price;
  const productImage = product.image || DEFAULT_PRODUCT.image;
  const productDescription =
    product.description || DEFAULT_PRODUCT.description;

  const handleAddToCart = () => {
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
      quantity
    );
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  const handleGoToCart = () => {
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

  const insideBox = SNACK_IMAGES.slice(0, 5);
  const recommendedSnacks = SNACK_IMAGES.slice(3, 8);

  const productImages = [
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
        maxWidth="xl"
        sx={{
          width: "100%",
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
        <ProductHeader title={productName} onBack={() => router.back()} />

        {/* TOP PRODUCT SPLIT GRID */}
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
            onDecrement={() => setQuantity((prev) => Math.max(1, prev - 1))}
            onIncrement={() => setQuantity((prev) => prev + 1)}
            isAdded={isAdded}
            onAddToCart={handleAddToCart}
            onGoToCart={handleGoToCart}
            productInfoOpen={productInfoOpen}
            onToggleProductInfo={() => setProductInfoOpen((prev) => !prev)}
            deliveryOpen={deliveryOpen}
            onToggleDelivery={() => setDeliveryOpen((prev) => !prev)}
          />
        </Box>

        {/* WHAT'S INSIDE THE BOX */}
        <SnackSection title="What’s inside the box!" items={insideBox} />

        {/* YOU MIGHT ALSO LIKE */}
        <SnackSection
          title="YOU MIGHT ALSO LIKE"
          items={recommendedSnacks}
          selectable
          selectedIds={selectedSnacks}
          onSelectItem={handleSnackToggle}
          actionButton={
            <Box
              sx={{
                display: "flex !important",
                justifyContent: "center !important",
                mt: "24px !important",
              }}
            >
              <Button
                onClick={() => router.push("/boxes")}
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
      </Container>
    </Box>
  );
}