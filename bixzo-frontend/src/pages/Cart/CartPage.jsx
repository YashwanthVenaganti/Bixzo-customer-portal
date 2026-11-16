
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
        p: "3px",
        width: "28px",
        height: "32px",
        fontSize: "18px",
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
        width: "24px",
        height: "24px",
        flexShrink: 0,
        "&:hover": {
          backgroundColor: "#E5DADA",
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

// Same grid columns are used for both the header and cart rows.
const cartGridColumns = {
  xs: "minmax(0, 1fr) 88px",
  sm: "minmax(0, 1fr) 100px",
  md: "minmax(0, 2fr) minmax(85px, 0.75fr) minmax(110px, 1fr) minmax(120px, 0.9fr)",
};

const cartGridPadding = {
  xs: "10px 12px !important",
  sm: "12px 18px !important",
  md: "12px 20px !important",
};

const headerTypography = {
  ...fontRegular,
  fontSize: {
    xs: "13px",
    sm: "14px",
    md: "16px",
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
        backgroundColor: "#FFFFFF",
        minHeight: "100vh",
        fontFamily: "Delight, sans-serif",
        pb: "40px !important",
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
          mb: "20px !important",
          mt: "100px !important",
          px: "12px !important",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Alga, serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: {
              xs: "30px",
              sm: "38px",
              md: "48px",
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



      <Box
        sx={{
          width: "100%",
          mx: "auto",
          px: {
            xs: "16px !important",
            sm: "22px !important",
            md: "26px !important",
          },
          pt: {
            xs: "22px !important",
            sm: "26px !important",
            md: "33px !important",
          },
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 2.2fr) minmax(250px, 0.9fr)",
          },
          gap: {
            xs: "30px",
            md: "23px",
          },
          alignItems: "start",
        }}
      >


        <Box sx={{ minWidth: 0, width: "100%" }}>


          <Box
            sx={{
              minHeight: {
                xs: "38px",
                md: "42px",
              },
              background:
                "linear-gradient(105deg, #990014 0%, #4B0006 100%)",
              borderRadius: "3px",
              display: "grid",
              gridTemplateColumns: cartGridColumns,
              alignItems: "center",
              px: "10px !important",
              color: "#FFFFFF",
              columnGap: "8px",
            }}
          >
            <Typography sx={headerTypography}>
              Item
            </Typography>

            <Typography
              sx={{
                ...headerTypography,
                display: { xs: "none", md: "block" },
              }}
            >
              Price
            </Typography>

            <Typography
              sx={{
                ...headerTypography,
                textAlign: "center",
              }}
            >
              Quantity
            </Typography>

            <Typography
              sx={{
                ...headerTypography,
                display: { xs: "none", md: "block" },
                textAlign: "right",
              }}
            >
              Subtotal
            </Typography>
          </Box>

          {/* CART ITEMS */}

          {cartItems.map((item) => (
            <Box
              key={item.id}
              sx={{
                minHeight: {
                  xs: "100px",
                  sm: "100px",
                  md: "84px",
                },
                display: "grid",
                gridTemplateColumns: cartGridColumns,
                alignItems: "center",
                px: cartGridPadding,
                columnGap: "8px",
                borderBottom: item.selected
                  ? "none"
                  : "1px solid #E0E0E0",
                background: item.selected
                  ? "linear-gradient(105deg, #700015 0%, #350006 100%)"
                  : "#FFFFFF",
                color: item.selected ? "#FFFFFF" : "#111111",
                transition: "background 0.2s ease",
                boxSizing: "border-box",
              }}
            >


              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  minWidth: 0,
                  width: "100%",
                  gap: {
                    xs: "6px",
                    sm: "10px",
                    md: "11px",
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
                      xs: "44px",
                      sm: "52px",
                      md: "54px",
                    },
                    height: {
                      xs: "44px",
                      sm: "52px",
                      md: "54px",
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
                        px: "5px !important",
                        py: "1px !important",
                        fontSize: "8px",
                        mb: "2px",
                      }}
                    >
                      {item.tag}
                    </Typography>
                  )}

                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontWeight: 500,
                      fontStyle: "normal",
                      fontSize: {
                        xs: "13px",
                        sm: "15px",
                        md: "16px",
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
                      fontSize: {
                        xs: "11px",
                        sm: "12px",
                        md: "14px",
                      },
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


                <Box
                  sx={{
                    display: { xs: "flex", md: "none" },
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


              <Typography
                sx={{
                  display: { xs: "none", md: "block" },
                  ...fontRegular,
                  fontSize: {
                    md: "14px",
                  },
                  whiteSpace: "nowrap",
                }}
              >
                {formatPrice(item.price)}
              </Typography>


              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  justifySelf: "center",
                  width: {
                    xs: "80px",
                    sm: "92px",
                    md: "103px",
                  },
                  maxWidth: "100%",
                  height: {
                    xs: "32px",
                    sm: "38px",
                    md: "42px",
                  },
                  border: item.selected
                    ? "1px solid rgba(255,255,255,0.35)"
                    : "1px solid #EAEAEA",
                  borderRadius: "30px",
                  flexShrink: 0,
                  boxSizing: "border-box",
                }}
              >
                <QuantityButton
                  onClick={() => updateQuantity(item.id, -1)}
                >
                  −
                </QuantityButton>

                <Typography
                  sx={{
                    ...fontRegular,
                    fontSize: {
                      xs: "12px",
                      sm: "13px",
                      md: "14px",
                    },
                    fontWeight: 500,
                    minWidth: "20px",
                    textAlign: "center",
                    flex: 1,
                  }}
                >
                  {item.quantity}
                </Typography>

                <QuantityButton
                  onClick={() => updateQuantity(item.id, 1)}
                >
                  +
                </QuantityButton>
              </Box>


              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: "12px",
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    ...fontRegular,
                    fontSize: "14px",
                    whiteSpace: "nowrap",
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


          <Box
            sx={{
              display: "flex",
              alignItems: { xs: "stretch", sm: "flex-end" },
              flexWrap: "wrap",
              gap: { xs: "10px", sm: "8px" },
              mt: "21px !important",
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
                  sm: "0 1 329px",
                },
                width: {
                  xs: "100% !important",
                  sm: "329px !important",
                },
                maxWidth: {
                  xs: "100%",
                  sm: "329px",
                },
                height: "58px",
                "& .MuiOutlinedInput-root": {
                  height: "58px !important",
                  borderRadius: "44px !important",
                  backgroundColor: "#F5F5F5",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "14px",
                  "& fieldset": {
                    border: "none",
                  },
                },
                "& input": {
                  px: "20px !important",
                },
              }}
            />

            <Button
              onClick={applyCoupon}
              sx={{
                width: { xs: "calc(50% - 5px)", sm: "117px !important" },
                minWidth: { xs: 0, sm: "117px !important" },
                height: "48px",
                borderRadius: "44px !important",
                backgroundColor: "#650014",
                color: "#FFFFFF",
                fontSize: "14px",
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
                width: { xs: "calc(50% - 5px)", sm: "117px !important" },
                minWidth: { xs: 0, sm: "117px !important" },
                height: "48px",
                border: "1px solid #D5D5D5",
                borderRadius: "44px !important",
                color: "#111111",
                fontSize: "14px",
                textTransform: "none",
                flexShrink: 0,
              }}
            >
              Remove
            </Button>

            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", sm: "block" },
              }}
            />

            <Button
              onClick={clearCart}
              sx={{
                color: "#111111",
                textDecoration: "underline",
                fontSize: "12px",
                textTransform: "none",
                px: 0,
                whiteSpace: "nowrap",
                ml: { xs: "auto", sm: 0 },
                alignSelf: { xs: "flex-end", sm: "auto" },
              }}
            >
              Clear Shopping Cart
            </Button>
          </Box>

          {couponApplied && (
            <Typography
              sx={{
                fontSize: "11px",
                color: "#168A20",
                mt: "8px",
              }}
            >
              Coupon code entered successfully.
            </Typography>
          )}
        </Box>


        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "13px",
          }}
        >
          <Box
            sx={{
              border: "1px solid #E5E5E5",
              borderRadius: "7px",
              overflow: "hidden",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <Typography
              sx={{
                ...fontRegular,
                fontSize: "20px",
                px: "16px !important",
                py: "18px !important",
              }}
            >
              Order Summary
            </Typography>

            <Divider />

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
                    xs: "55px",
                    sm: "60px",
                  },
                  px: {
                    xs: "16px !important",
                    sm: "19px !important",
                  },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  borderBottom:
                    item.label === "Total"
                      ? "none"
                      : "1px solid #E5E5E5",
                }}
              >
                <Typography
                  sx={{
                    ...fontRegular,
                    fontSize: {
                      xs: "14px",
                      sm: "16px",
                    },
                    color: "#838383",
                  }}
                >
                  {item.label}
                </Typography>

                {item.discount ? (
                  <Typography
                    sx={{
                      ...fontRegular,
                      fontSize: {
                        xs: "17px",
                        sm: "20px",
                      },
                      backgroundColor: "#D9FFD2",
                      color: "#168A20",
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
                      fontSize: {
                        xs: "17px",
                        sm: "20px",
                      },
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.value}
                  </Typography>
                )}
              </Box>
            ))}
          </Box>

          {/* CHECKOUT BUTTON */}

          <Button
            component={Link}
            href="/checkout"
            fullWidth
            sx={{
              height: "45px",
              borderRadius: "30px",
              backgroundColor: "#650014",
              color: "#FFFFFF",
              fontSize: "14px",
              textTransform: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
              "&:hover": {
                backgroundColor: "#850019",
              },
            }}
          >
            Proceed To Checkout
          </Button>


          <Button
            fullWidth
            sx={{
              height: "45px",
              borderRadius: "30px",
              border: "1px solid #D5D5D5",
              color: "#111111",
              fontSize: "14px",
              textTransform: "none",
            }}
          >
            Continue Shopping
          </Button>



          <Box
            sx={{
              background:
                "linear-gradient(110deg, #650014 0%, #3B080D 100%)",
              borderRadius: "8px",
              overflow: "hidden",
              color: "#FFFFFF",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: "20px",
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
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontStyle: "normal",
                    fontSize: {
                      xs: "13px",
                      sm: "14px",
                      md: "16px",
                    },
                    lineHeight: {
                      xs: "130%",
                      md: "100%",
                    },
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
