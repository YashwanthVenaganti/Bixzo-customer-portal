"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  Button,
  Checkbox,
  IconButton,
  TextField,
  Divider,
  Stack,
} from "@mui/material";

const initialCartItems = [
  {
    id: 1,
    name: "Kids",
    price: 1560,
    quantity: 14,
    subtotal: 2300,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&auto=format&fit=crop&q=85",
    selected: false,
  },
  {
    id: 2,
    name: "Wellness Edit",
    price: 890,
    quantity: 12,
    subtotal: 3412,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=300&auto=format&fit=crop&q=85",
    selected: false,
  },
  {
    id: 3,
    name: "Veg sandwich",
    price: 760,
    quantity: 11,
    subtotal: 1300,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&auto=format&fit=crop&q=85",
    selected: true,
    tag: "MIXZO",
  },
  {
    id: 4,
    name: "Healthy",
    price: 1560,
    quantity: 14,
    subtotal: 2300,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&auto=format&fit=crop&q=85",
    selected: false,
  },
  {
    id: 5,
    name: "Normal",
    price: 890,
    quantity: 12,
    subtotal: 3412,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=300&auto=format&fit=crop&q=85",
    selected: false,
  },
  {
    id: 6,
    name: "Premium",
    price: 760,
    quantity: 18,
    subtotal: 1300,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&auto=format&fit=crop&q=85",
    selected: false,
  },
];

const formatPrice = (price) =>
  `₹${Number(price).toLocaleString("en-IN")}`;

const fontRegular = {
  fontFamily: "Delight, sans-serif",
  fontWeight: 400,
  fontStyle: "normal",
  lineHeight: "100%",
  letterSpacing: "0%",
};

function QuantityButton({ children, onClick }) {
  return (
    <IconButton
      onClick={onClick}
      size="small"
      sx={{
        color: "inherit",
        p: "3px !important",
        width: { xs: "24px", sm: "28px" },
        height: "32px",
        fontSize: { xs: "16px", sm: "18px" },
        fontWeight: 300,
        flexShrink: 0,
      }}
    >
      {children}
    </IconButton>
  );
}

function DeleteButton({ onClick, selected }) {
  return (
    <IconButton
      onClick={onClick}
      size="small"
      aria-label="Delete item"
      sx={{
        backgroundColor: selected
          ? "rgba(255,255,255,0.18)"
          : "#F1F1F1",
        color: selected ? "#FFFFFF" : "#555555",
        width: { xs: "26px", md: "28px" },
        height: { xs: "26px", md: "28px" },
        p: "6px !important",
        ml: { xs: "6px !important", md: "14px !important", lg: "24px !important" },
        flexShrink: 0,
        "&:hover": {
          backgroundColor: selected
            ? "rgba(255,255,255,0.28)"
            : "#E5DADA",
        },
      }}
    >
      <Box
        component="span"
        sx={{
          width: "9px",
          height: "11px",
          border: "1px solid currentColor",
          borderRadius: "1px",
          position: "relative",
          display: "block",
          "&::before": {
            content: '""',
            position: "absolute",
            width: "11px",
            height: "1px",
            backgroundColor: "currentColor",
            top: "-3px",
            left: "-2px",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            width: "5px",
            height: "1px",
            backgroundColor: "currentColor",
            top: "-5px",
            left: "1px",
          },
        }}
      />
    </IconButton>
  );
}

// Same grid columns and horizontal padding are used for both header and cart rows
const cartGridColumns = {
  xs: "minmax(0, 1fr) 82px",
  sm: "minmax(0, 1.8fr) minmax(70px, 0.7fr) minmax(96px, 0.9fr) minmax(105px, 0.9fr)",
  md: "minmax(0, 2fr) minmax(75px, 0.7fr) minmax(105px, 0.95fr) minmax(125px, 1fr)",
  lg: "minmax(0, 2.1fr) minmax(85px, 0.75fr) minmax(120px, 1fr) minmax(145px, 1fr)",
};

const cartGridPadding = {
  xs: "0px 10px !important",
  sm: "0px 16px !important",
  md: "0px 18px !important",
  lg: "0px 24px !important",
};

const headerTypography = {
  ...fontRegular,
  fontSize: {
    xs: "13px",
    sm: "14px",
    md: "15px",
    lg: "16px",
  },
  color: "#FFFFFF",
  whiteSpace: "nowrap",
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const updateQuantity = (id, change) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: Math.max(1, item.quantity + change),
          }
          : item
      )
    );
  };

  const toggleSelection = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, selected: !item.selected }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const applyCoupon = () => {
    if (coupon.trim()) {
      setCouponApplied(true);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flow-root",
        background: {
          xs: "linear-gradient(to bottom, #5C1628 0px, #5C1628 70px, #FFFFFF 70px)",
          md: "linear-gradient(to bottom, #5C1628 0px, #5C1628 100px, #FFFFFF 100px)",
        },
        minHeight: "100vh",
        fontFamily: "Delight, sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* PAGE HEADING */}
      <Box
        sx={{
          width: "100%",
          height: {
            xs: "105px",
            sm: "140px",
            md: "180px",
          },
          backgroundImage: `url("/Frame 322.png")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          textAlign: "center",
          mt: {
            xs: "70px !important",
            md: "100px !important",
          },
          px: "12px !important",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Alga, serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: {
              xs: "22px",
              sm: "28px",
              md: "54px",
            },
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "#111111",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          YOUR BIXZO CART
        </Typography>

        <Typography
          sx={{
            ...fontRegular,
            fontSize: {
              xs: "12px",
              sm: "14px",
              md: "16px",
            },
            color: "#0000005E",
            textAlign: "center",
            mt: "8px !important",
          }}
        >
          A Little Happiness, Almost Yours.
        </Typography>
      </Box>

      {/* MAIN CART LAYOUT - EQUAL SURROUNDING PADDING & EQUAL GAP */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1440px",
          mx: "auto !important",
          p: {
            xs: "16px !important",
            sm: "24px !important",
            md: "28px !important",
            lg: "36px !important",
          },
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) 310px",
            lg: "minmax(0, 1fr) 360px",
          },
          gap: {
            xs: "20px !important",
            sm: "24px !important",
            md: "28px !important",
            lg: "36px !important",
          },
          alignItems: "start",
          boxSizing: "border-box",
        }}
      >
        {/* LEFT TABLE + COUPON SECTION */}
        <Box sx={{ minWidth: 0, width: "100%" }}>
          {/* TABLE HEADER */}
          <Box
            sx={{
              minHeight: {
                xs: "38px",
                md: "44px",
              },
              background: "linear-gradient(105deg, #990014 0%, #4B0006 100%)",
              borderRadius: "4px",
              display: "grid",
              gridTemplateColumns: cartGridColumns,
              alignItems: "center",
              px: cartGridPadding,
              py: "0px !important",
              color: "#FFFFFF",
              columnGap: "8px",
              boxSizing: "border-box",
            }}
          >
            <Typography
              sx={{
                ...headerTypography,
                fontFamily: "'Cormorant Garamond', serif !important",
                pl: {
                  xs: "0px !important",
                  sm: "28px !important",
                  md: "32px !important",
                  lg: "34px !important",
                },
              }}
            >
              Item
            </Typography>

            <Typography
              sx={{
                ...headerTypography,
                fontFamily: "'Cormorant Garamond', serif !important",
                display: { xs: "none", sm: "block" },
              }}
            >
              Price
            </Typography>

            <Typography
              sx={{
                ...headerTypography,
                fontFamily: "'Cormorant Garamond', serif !important",
                textAlign: "center",
              }}
            >
              Quantity
            </Typography>

            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                justifyContent: "flex-end",
                pr: {
                  sm: "34px !important",
                  md: "42px !important",
                  lg: "52px !important",
                },
              }}
            >
              <Typography
                sx={{
                  ...headerTypography,
                  fontFamily: "'Cormorant Garamond', serif !important",
                }}
              >
                Subtotal
              </Typography>
            </Box>
          </Box>

          {/* CART ITEMS */}
          {cartItems.map((item) => (
            <Box
              key={item.id}
              sx={{
                height: {
                  xs: "92px !important",
                  sm: "96px !important",
                  md: "100px !important",
                },
                minHeight: {
                  xs: "92px !important",
                  sm: "96px !important",
                  md: "100px !important",
                },
                maxHeight: {
                  xs: "92px !important",
                  sm: "96px !important",
                  md: "100px !important",
                },
                display: "grid",
                gridTemplateColumns: cartGridColumns,
                alignItems: "center",
                px: { xs: cartGridPadding, md: "10px !important" },
                columnGap: "8px",
                borderBottom: item.selected
                  ? "1px solid transparent"
                  : "1px solid #E0E0E0",
                background: item.selected
                  ? "linear-gradient(105deg, #700015 0%, #350006 100%)"
                  : "#FFFFFF",
                color: item.selected ? "#FFFFFF" : "#111111",
                transition: "background 0.2s ease",
                boxSizing: "border-box",
              }}
            >
              {/* COLUMN 1: CHECKBOX + IMAGE + NAME */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  minWidth: 0,
                  width: "100%",
                  gap: {
                    xs: "6px",
                    sm: "10px",
                    md: "12px",
                    lg: "14px",
                  },
                }}
              >
                <Checkbox
                  checked={item.selected}
                  onChange={() => toggleSelection(item.id)}
                  size="small"
                  sx={{
                    p: "3px !important",
                    flexShrink: 0,
                    color: item.selected ? "#FFFFFF" : "#BDBDBD",
                    "&.Mui-checked": {
                      color: item.selected ? "#FFFFFF" : "#800014",
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: {
                        xs: "15px",
                        sm: "16px",
                        md: "18px",
                      },
                    },
                  }}
                />

                <Box
                  component="img"
                  src={item.image}
                  alt={item.name}
                  sx={{
                    width: {
                      xs: "42px",
                      sm: "48px",
                      md: "52px",
                      lg: "54px",
                    },
                    height: {
                      xs: "42px",
                      sm: "48px",
                      md: "52px",
                      lg: "54px",
                    },
                    borderRadius: "50%",
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />

                <Box
                  sx={{
                    minWidth: 0,
                    flex: 1,
                    overflow: "hidden",
                  }}
                >
                  {item.tag && (
                    <Typography
                      sx={{
                        display: "inline-block",
                        backgroundColor: "#A50019",
                        color: "#FFFFFF",
                        borderRadius: "10px",
                        px: "7px !important",
                        py: "2px !important",
                        fontFamily: "'Source Serif 4', serif !important",
                        fontSize: "8px",
                        lineHeight: 1,
                        mb: "4px !important",
                      }}
                    >
                      {item.tag}
                    </Typography>
                  )}

                  <Typography
                    sx={{
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontWeight: 500,
                      fontStyle: "normal",
                      fontSize: {
                        xs: "14px",
                        sm: "15px",
                        md: "16px",
                        lg: "17px",
                      },
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.name}
                  </Typography>

                  <Typography
                    sx={{
                      ...fontRegular,
                      fontFamily: "'Source Serif 4', serif !important",
                      fontWeight: 300,
                      fontSize: {
                        xs: "11px",
                        sm: "12px",
                        md: "13px",
                      },
                      lineHeight: "125%",
                      color: item.selected ? "#D5BFC2" : "#0000005E",
                      mt: "4px !important",
                      whiteSpace: "normal",
                    }}
                  >
                    Item 01, Item 02...
                    <br />
                    Item 03........
                  </Typography>
                </Box>

                {/* MOBILE DELETE BUTTON */}
                <Box
                  sx={{
                    display: { xs: "flex", sm: "none" },
                    alignItems: "center",
                    justifyContent: "flex-end",
                    ml: "auto !important",
                    flexShrink: 0,
                  }}
                >
                  <DeleteButton
                    onClick={() => removeItem(item.id)}
                    selected={item.selected}
                  />
                </Box>
              </Box>

              {/* COLUMN 2: PRICE */}
              <Typography
                sx={{
                  display: { xs: "none", sm: "block" },
                  ...fontRegular,
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: { sm: "13px", md: "14px" },
                  whiteSpace: "nowrap",
                }}
              >
                {formatPrice(item.price)}
              </Typography>

              {/* COLUMN 3: QUANTITY */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  justifySelf: "center",
                  width: {
                    xs: "76px",
                    sm: "88px",
                    md: "96px",
                    lg: "103px",
                  },
                  maxWidth: "100%",
                  height: {
                    xs: "32px",
                    sm: "36px",
                    md: "40px",
                    lg: "42px",
                  },
                  border: item.selected
                    ? "1px solid rgba(255,255,255,0.35)"
                    : "1px solid #EAEAEA",
                  borderRadius: "30px",
                  flexShrink: 0,
                  boxSizing: "border-box",
                }}
              >
                <QuantityButton onClick={() => updateQuantity(item.id, -1)}>
                  −
                </QuantityButton>

                <Typography
                  sx={{
                    ...fontRegular,
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: {
                      xs: "12px",
                      sm: "13px",
                      md: "14px",
                    },
                    fontWeight: 500,
                    minWidth: "18px",
                    textAlign: "center",
                    flex: 1,
                  }}
                >
                  {item.quantity}
                </Typography>

                <QuantityButton onClick={() => updateQuantity(item.id, 1)}>
                  +
                </QuantityButton>
              </Box>

              {/* COLUMN 4: SUBTOTAL + DELETE ICON */}
              <Box
                sx={{
                  display: { xs: "none", sm: "flex" },
                  alignItems: "center",
                  justifyContent: "flex-end",
                  width: "100%",
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    ...fontRegular,
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: { sm: "13px", md: "14px" },
                    whiteSpace: "nowrap",
                    minWidth: { sm: "48px", md: "56px" },
                    textAlign: "right",
                  }}
                >
                  {formatPrice(item.subtotal)}
                </Typography>

                <DeleteButton
                  onClick={() => removeItem(item.id)}
                  selected={item.selected}
                />
              </Box>
            </Box>
          ))}

          {/* COUPON BAR & CLEAR CART */}
          <Box
            sx={{
              display: "flex",
              alignItems: { xs: "stretch", sm: "center" },
              flexWrap: "wrap",
              gap: { xs: "10px", sm: "10px" },
              mt: "24px !important",
              width: "100%",
            }}
          >
            <TextField
              placeholder="Coupon Code"
              size="small"
              value={coupon}
              onChange={(e) => {
                setCoupon(e.target.value);
                setCouponApplied(false);
              }}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  sm: "1 1 220px",
                  lg: "0 1 329px",
                },
                width: {
                  xs: "100% !important",
                  sm: "auto !important",
                  lg: "329px !important",
                },
                maxWidth: {
                  xs: "100%",
                  lg: "329px",
                },
                height: { xs: "48px", md: "52px" },
                "& .MuiOutlinedInput-root": {
                  height: { xs: "48px !important", md: "52px !important" },
                  borderRadius: "44px !important",
                  backgroundColor: "#F5F5F5",
                  fontFamily: "'Source Serif 4', serif !important",
                  fontSize: "14px",
                  "& fieldset": {
                    border: "none",
                  },
                },
                "& input": {
                  px: "20px !important",
                  fontFamily: "'Source Serif 4', serif !important",
                },
              }}
            />

            <Button
              onClick={applyCoupon}
              sx={{
                width: {
                  xs: "calc(50% - 5px)",
                  sm: "105px !important",
                  lg: "117px !important",
                },
                minWidth: { xs: 0, sm: "105px !important", lg: "117px !important" },
                height: "48px",
                borderRadius: "44px !important",
                backgroundColor: "#650014",
                color: "#FFFFFF",
                fontFamily: "'Cormorant Garamond', serif !important",
                fontSize: "15px",
                textTransform: "none",
                flexShrink: 0,
                "&:hover": {
                  backgroundColor: "#850019",
                },
              }}
            >
              Apply
            </Button>

            <Button
              onClick={() => {
                setCoupon("");
                setCouponApplied(false);
              }}
              sx={{
                width: {
                  xs: "calc(50% - 5px)",
                  sm: "105px !important",
                  lg: "117px !important",
                },
                minWidth: { xs: 0, sm: "105px !important", lg: "117px !important" },
                height: "48px",
                border: "1px solid #D5D5D5",
                borderRadius: "44px !important",
                color: "#111111",
                fontFamily: "'Cormorant Garamond', serif !important",
                fontSize: "15px",
                textTransform: "none",
                flexShrink: 0,
              }}
            >
              Remove
            </Button>

            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", lg: "block" },
              }}
            />

            <Button
              onClick={clearCart}
              sx={{
                color: "#111111",
                textDecoration: "underline",
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: "13px",
                textTransform: "none",
                px: "0px !important",
                whiteSpace: "nowrap",
                ml: { xs: "auto !important", lg: "0px !important" },
                alignSelf: { xs: "flex-end", sm: "center" },
              }}
            >
              Clear Shopping Cart
            </Button>
          </Box>

          {couponApplied && (
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: "12px",
                color: "#168A20",
                mt: "8px !important",
              }}
            >
              Coupon code entered successfully.
            </Typography>
          )}
        </Box>

        {/* RIGHT ORDER SUMMARY + CHECKOUT NOTES */}
        <Box
          sx={{
            width: "100%",
            maxWidth: {
              xs: "100% !important",
              md: "310px !important",
              lg: "360px !important",
            },
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "13px !important",
            boxSizing: "border-box !important",
          }}
        >
          {/* ORDER SUMMARY */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF !important",
              border: "1px solid #E5E5E5",
              borderRadius: "7px",
              overflow: "hidden",
              width: "100%",
              boxSizing: "border-box !important",
            }}
          >
            <Typography
              sx={{
                ...fontRegular,
                fontFamily: "'Cormorant Garamond', serif !important",
                fontWeight: 500,
                fontSize: { xs: "20px", md: "22px" },
                color: "#160D0E !important",
                px: "16px !important",
                py: "18px !important",
              }}
            >
              Order Summary
            </Typography>

            <Divider sx={{ borderColor: "#E5E5E5 !important" }} />

            {[
              { label: "Subtotal", value: "₹4590" },
              { label: "Shipping", value: "₹130" },
              {
                label: "Coupon Discount",
                value: "-₹30",
                discount: true,
              },
              { label: "Total", value: "₹4600" },
            ].map((item) => (
              <Box
                key={item.label}
                sx={{
                  minHeight: {
                    xs: "52px",
                    sm: "58px",
                    md: "60px",
                  },
                  px: {
                    xs: "16px !important",
                    sm: "19px !important",
                  },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  backgroundColor: "#FFFFFF !important",
                  borderBottom: item.label === "Total" ? "none" : "1px solid #E5E5E5",
                  boxSizing: "border-box !important",
                }}
              >
                <Typography
                  sx={{
                    ...fontRegular,
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: {
                      xs: "14px",
                      sm: "15px",
                      md: "16px",
                    },
                    fontWeight: item.label === "Total" ? 600 : 400,
                    color:
                      item.label === "Total"
                        ? "#160D0E !important"
                        : "#4A4545 !important",
                  }}
                >
                  {item.label}
                </Typography>

                {item.discount ? (
                  <Typography
                    sx={{
                      ...fontRegular,
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: {
                        xs: "16px",
                        sm: "18px",
                        md: "20px",
                      },
                      fontWeight: 500,
                      backgroundColor: "#D9FFD2 !important",
                      color: "#168A20 !important",
                      borderRadius: "15px",
                      px: "8px !important",
                      py: "3px !important",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.value}
                  </Typography>
                ) : (
                  <Typography
                    sx={{
                      ...fontRegular,
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: {
                        xs: "16px",
                        sm: "18px",
                        md: "20px",
                      },
                      fontWeight: item.label === "Total" ? 600 : 400,
                      color: "#160D0E !important",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.value}
                  </Typography>
                )}
              </Box>
            ))}
          </Box>

          <Button
            component={Link}
            href="/checkout"
            fullWidth
            sx={{
              width: "100%",
              height: "45px",
              borderRadius: "30px",
              backgroundColor: "#650014",
              color: "#FFFFFF !important",
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: "15px",
              textTransform: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none !important",

              "&:link": {
                color: "#FFFFFF !important",
              },
              "&:visited": {
                color: "#FFFFFF !important",
              },
              "&:hover": {
                backgroundColor: "#850019",
                color: "#FFFFFF !important",
                textDecoration: "none !important",
              },
              "&:active": {
                color: "#FFFFFF !important",
              },
            }}
          >
            Proceed To Checkout
          </Button>

          <Button
            fullWidth
            sx={{
              width: "100%",
              height: "45px",
              borderRadius: "30px",
              border: "1px solid #D5D5D5",
              color: "#111111",
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: "15px",
              textTransform: "none",
            }}
          >
            Continue Shopping
          </Button>

          {/* BEFORE YOU CHECKOUT CARD */}
          <Box
            sx={{
              width: "100%",
              background: "linear-gradient(110deg, #650014 0%, #3B080D 100%)",
              borderRadius: "8px",
              overflow: "hidden",
              color: "#FFFFFF",
              boxSizing: "border-box !important",
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif !important",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: { xs: "20px", md: "22px" },
                lineHeight: "100%",
                letterSpacing: "0%",
                px: "14px !important",
                py: "17px !important",
                borderBottom: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              Before you Checkout
            </Typography>

            <Stack
              spacing={1.5}
              sx={{
                px: {
                  xs: "15px !important",
                  sm: "20px !important",
                },
                py: "17px !important",
              }}
            >
              {[
                "Minimum order: 10 boxes per item.",
                "All orders must be placed at least 10 hours before the preferred delivery time.",
                "Available delivery dates and time slots depend on your selected city and order availability.",
                "Each item in your cart must meet the minimum order requirement.",
              ].map((text, index) => (
                <Typography
                  key={index}
                  sx={{
                    fontFamily: "'Source Serif 4', serif !important",
                    fontWeight: 300,
                    fontStyle: "normal",
                    fontSize: {
                      xs: "13px",
                      sm: "14px",
                      md: "15px",
                    },
                    lineHeight: "130%",
                    letterSpacing: "0%",
                    color: "#F5E8E9",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "7px",
                  }}
                >
                  <Box component="span" sx={{ flexShrink: 0 }}>
                    •
                  </Box>
                  <Box component="span">{text}</Box>
                </Typography>
              ))}
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

CartPage.noFooter = true;